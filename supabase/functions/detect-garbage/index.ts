import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const { imageData } = await req.json();

    // Prepare user message with proper image format
    const userMessage: any = {
      role: 'user',
      content: []
    };

    if (imageData) {
      userMessage.content = [
        {
          type: 'text',
          text: 'Analyze this garbage image and provide detection results in JSON format.'
        },
        {
          type: 'image_url',
          image_url: {
            url: imageData
          }
        }
      ];
    } else {
      userMessage.content = 'Analyze plastic bottles (2kg) and provide detection results.';
    }

    // Call Lovable AI Gateway for garbage detection
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are an AI garbage detection expert. Analyze the image and detect the type of garbage, estimate its weight in kg, and calculate its raw material value in Indian Rupees. Also suggest 3 creative craft ideas that can be made from this garbage, with estimated craft values and profit margins.

Return your response as a JSON object with this exact structure:
{
  "detectedType": "string (e.g. 'Plastic Bottles', 'Cardboard', 'Glass Jars')",
  "weightKg": number,
  "rawValueInr": number,
  "suggestions": [
    {
      "name": "string (craft name)",
      "valueInr": number,
      "profitInr": number,
      "difficulty": "string (Easy/Medium/Hard)",
      "timeHours": number,
      "steps": ["step1", "step2", "step3", "step4"]
    }
  ],
  "ecoPoints": number (between 10-50 based on environmental impact)
}`
          },
          userMessage
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ 
          error: "Rate limit exceeded. Please try again later." 
        }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ 
          error: "AI credits exhausted. Please add credits to continue." 
        }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      const errorText = await response.text();
      console.error('AI Gateway Error:', response.status, errorText);
      throw new Error('AI Gateway request failed');
    }

    const data = await response.json();
    let aiResponse = data.choices[0].message.content;
    
    // Strip markdown code blocks if present
    if (aiResponse.includes('```json')) {
      aiResponse = aiResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    }
    
    // Parse the AI response
    let detectionResult;
    try {
      detectionResult = JSON.parse(aiResponse);
    } catch (e) {
      console.error('Failed to parse AI response:', aiResponse);
      // Fallback response
      detectionResult = {
        detectedType: "Plastic Bottles",
        weightKg: 2,
        rawValueInr: 30,
        suggestions: [
          {
            name: "Decorative Lamp",
            valueInr: 150,
            profitInr: 120,
            difficulty: "Medium",
            timeHours: 2,
            steps: ["Cut bottles", "Paint design", "Add LED light", "Wire assembly"]
          },
          {
            name: "Flower Pot",
            valueInr: 120,
            profitInr: 90,
            difficulty: "Easy",
            timeHours: 1,
            steps: ["Cut bottle", "Paint exterior", "Add drainage holes", "Decorate"]
          },
          {
            name: "Desk Organizer",
            valueInr: 100,
            profitInr: 70,
            difficulty: "Easy",
            timeHours: 1.5,
            steps: ["Cut multiple bottles", "Connect pieces", "Paint", "Add dividers"]
          }
        ],
        ecoPoints: 25
      };
    }

    return new Response(JSON.stringify(detectionResult), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in detect-garbage function:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
