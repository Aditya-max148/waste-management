import { useState, ChangeEvent } from "react";

type PredictionResult = {
  waste_type: string;
  confidence: number;
};

const WasteGenerate = () => {
  const [image, setImage] = useState<File | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImage(e.target.files[0]);
    }
  };

  const uploadImage = async () => {
    if (!image) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data: PredictionResult = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to analyze image. Check console for details.");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h2>🗑 Waste Classification AI</h2>

      <input type="file" accept="image/*" onChange={handleFileChange} />
      <br /><br />

      <button onClick={uploadImage}>Analyze Waste</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Result:</h3>
          <p>
            <b>Type:</b> {result.waste_type}
          </p>
          <p>
            <b>Confidence:</b> {result.confidence}%
          </p>
        </div>
      )}
    </div>
  );
};

export default WasteGenerate;
