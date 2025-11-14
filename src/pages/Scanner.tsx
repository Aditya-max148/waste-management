import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Lightbulb, Upload } from "lucide-react";

const WasteIdeaGenerator = () => {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [ideas, setIdeas] = useState<
    { title: string; steps: string[]; img?: string; price?: string; video?: string }[]
  >([]);
  const [detectedType, setDetectedType] = useState("");

  // Image Upload Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name.toLowerCase());
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Waste Type Detection
  const detectWasteType = (name: string) => {
    if (!name) return "unknown";
    if (name.includes("plastic")) return "plastic";
    if (name.includes("glass") || name.includes("bottle") || name.includes("wine")) return "glass";
    if (name.includes("paper") || name.includes("cardboard")) return "paper";
    if (name.includes("kitchen") || name.includes("organic") || name.includes("food")) return "kitchen";
    if (name.includes("metal") || name.includes("tin") || name.includes("aluminium")) return "metal";
    if (name.includes("ewaste") || name.includes("battery") || name.includes("circuit")) return "ewaste";
    if (name.includes("cloth") || name.includes("fabric") || name.includes("jeans")) return "cloth";
    return "unknown";
  };

  // Main Idea Generator
  const generateIdeas = () => {
    if (!image) return;

    const typeKey = detectWasteType(fileName);
    let type = "";
    let ideasList: any[] = [];

    switch (typeKey) {
      case "plastic":
        type = "Plastic Waste";
        ideasList = [
          {
            title: "Plastic Bottle Planter",
            steps: ["Cut bottle", "Punch holes", "Add soil", "Grow herbs"],
            price: "₹80–₹150",
            img: "https://media.istockphoto.com/id/914364394/photo/pink-funny-flowerpot.jpg?s=612x612&w=0&k=20&c=QogAeIAYKp9nA0k0VxxIAmOoboLrBv8nNvnjZshLD1M=",
            video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Planter"
          },
          {
            title: "LED Plastic Bottle Lamp",
            steps: ["Shape bottle", "Insert LED", "Decorate"],
            price: "₹150–₹300",
            img: "data:image/jpeg;base64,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",
            video: "https://www.youtube.com/results?search_query=LED+Plastic+Bottle+Lamp"
          },
          {
            title: "Plastic Bottle Bird Feeder",
            steps: ["Cut openings", "Insert wooden perch", "Fill seeds", "Hang outdoors"],
            price: "₹60–₹150",
            img: "https://media.istockphoto.com/id/2153338355/photo/seeds-in-bird-feeder-hunging-on-a-tree-in-forest.jpg?s=1024x1024&w=is&k=20&c=DPJ1jRz7xf0uyOQcRMolXK5cYnlMEgeMlgsPp2yy4s4=",
            video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Bird+Feeder"
          }
        ];
        break;

      case "glass":
        type = "Glass / Wine Bottle";
        ideasList = [
          {
            title: "Wine Bottle Lamp",
            steps: ["Clean bottle", "Insert fairy lights", "Decorate"],
            price: "₹200–₹500",
            img: "https://dornob.com/wp-content/uploads/2010/05/diy-outdoor-wine-bottle-lantern_640x.jpg",
            video: "https://www.youtube.com/results?search_query=Wine+Bottle+Lamp"
          },
          {
            title: "Glass Flower Vase",
            steps: ["Remove labels", "Paint", "Add flowers"],
            price: "₹250–₹400",
            img: "https://cdn.pixabay.com/photo/2016/05/14/19/18/flowers-1392392_1280.jpg",
            video: "https://www.youtube.com/results?search_query=Glass+Flower+Vase"
          },
          {
            title: "Glass Bottle Painted Lamp",
            steps: ["Wash bottle", "Paint patterns", "Insert string lights", "Seal cap"],
            price: "₹300–₹500",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc4rWAqYbZj7yCWLoWLaWQ2YLpzcD4mwufiw&s",
            video: "https://www.youtube.com/results?search_query=Glass+Bottle+Painted+Lamp"
          },
        ];
        break;

      case "paper":
        type = "Paper Waste";
        ideasList = [
          {
            title: "Paper Wall Art",
            steps: ["Fold strips", "Create patterns", "Arrange on board", "Frame it"],
            price: "₹80–₹150",
            img: "https://cdn.pixabay.com/photo/2022/03/05/14/16/craft-7049336_1280.jpg",
            video: "https://www.youtube.com/results?search_query=Paper+Wall+Art"
          },
          {
            title: "Recycled Paper Gift Box",
            steps: ["Blend paper pulp", "Mold into box shape", "Dry", "Decorate with paint"],
            price: "₹120–₹220",
            img: "https://cdn.pixabay.com/photo/2020/12/09/13/59/gifts-5817555_1280.jpg",
            video: "https://www.youtube.com/results?search_query=Recycled+Paper+Gift+Box"
          },
          {
            title: "Paper Basket",
            steps: ["Roll strips", "Weave", "Glue", "Paint"],
            price: "₹150–₹250",
            img: "https://cdn.pixabay.com/photo/2022/02/13/06/59/baskets-7010479_1280.jpg",
            video: "https://www.youtube.com/results?search_query=Paper+Basket"
          }
        ];
        break;

      case "kitchen":
        type = "Kitchen Waste";
        ideasList = [
          {
            title: "Compost Fertilizer",
            steps: ["Collect peels", "Dry", "Grind", "Use for plants"],
            price: "₹0",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo30CQP1G8565J_C23DLGhmwrQwNSf3twFWw&s",
            video: "https://www.youtube.com/results?search_query=Compost+Fertilizer"
          },
          {
            title: "Biodegradable Plant Pot",
            steps: ["Mix peels + paper", "Mold", "Dry in sun"],
            price: "₹50–₹120",
            img: "https://m.media-amazon.com/images/I/71-kHePpSRL.jpg",
            video: "https://www.youtube.com/results?search_query=Biodegradable+Plant+Pot"
          },
          {
            title: "Eggshell Calcium Powder",
            steps: ["Wash shells", "Dry", "Crush", "Grind into fine powder"],
            price: "₹0–₹30",
            img: "https://m.media-amazon.com/images/I/61l9TnJ0tXL._AC_UF1000,1000_QL80_.jpg",
            video: "https://www.youtube.com/results?search_query=Eggshell+Calcium+Powder"
          },
        ];
        break;

      case "metal":
        type = "Metal Waste";
        ideasList = [
          {
            title: "Tin Can Pen Holder",
            steps: ["Clean can", "Wrap jute rope", "Decorate"],
            price: "₹100–₹200",
            img: "https://i0.wp.com/mydisposal.com/wp-content/uploads/2019/12/Pencil_Holder_Thumbnail.jpg?fit=1280%2C720&ssl=1",
            video: "https://www.youtube.com/results?search_query=Tin+Can+Pen+Holder"
          },
          {
            title: "Aluminum Can Flower",
            steps: ["Cut can into petals", "Shape flower", "Paint", "Attach stem"],
            price: "₹80–₹200",
            img: "https://content.instructables.com/FA9/GDNC/IDUQJL2C/FA9GDNCIDUQJL2C.jpg?auto=webp",
            video: "https://www.youtube.com/results?search_query=Aluminum+Can+Flower"
          },
          {
            title: "Old Key Wind Chime",
            steps: ["Collect old keys", "Attach to ring", "Add string", "Hang outside"],
            price: "₹120–₹250",
            img: "https://store.svaram.org/wp-content/uploads/2021/11/Wind-Chime-Space-Small-%C2%BD-Medium-%C2%BE-Big-1-New.png",
            video: "https://www.youtube.com/results?search_query=Old+Key+Wind+Chime"
          },

        ];
        break;

      case "ewaste":
        type = "Electronic Waste";
        ideasList = [
          {
            title: "Circuit Board Keychain",
            steps: ["Cut PCB", "Smooth edges", "Add ring"],
            price: "₹50–₹120",
            img: "https://content.instructables.com/FSM/S42C/KYSPDDL8/FSMS42CKYSPDDL8.jpg?auto=webp",
            video: "https://www.youtube.com/results?search_query=Circuit+Board+Keychain"
          },
          {
            title: "CPU Wall Art",
            steps: ["Remove CPU chip", "Polish", "Frame it"],
            price: "₹200–₹600",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl6alPymzm9l1mdMcinVvQ2KH05LKIzk2Pnw&s",
            video: "https://www.youtube.com/results?search_query=CPU+Wall+Art"
          },
          {
            title: "Hard Disk Clock",
            steps: ["Remove HDD cover", "Insert clock mechanism", "Fix hands", "Mount on wall"],
            price: "₹250–₹500",
            img: "https://i.ytimg.com/vi/Cw7SyduuSf4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDr9WrF90FDdGusRDH88JAycvvEuw",
            video: "https://www.youtube.com/results?search_query=Hard+Disk+Clock"
          },
        ];
        break;

      case "cloth":
        type = "Old Clothes / Fabric";
        ideasList = [
          {
            title: "T-Shirt Tote Bag",
            steps: ["Cut sleeves", "Tie bottom", "Make handle"],
            price: "₹100–₹250",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh2623bDqyi-am27i7-tKPzwF61Qy3XnlaEA&s",
            video: "https://www.youtube.com/results?search_query=T-Shirt+Tote+Bag"
          },
          {
            title: "Patchwork Cushion Cover",
            steps: ["Cut patches", "Sew", "Add zipper"],
            price: "₹150–₹350",
            img: "https://atrangistudio.com/cdn/shop/products/Atrangi_Studio_Patchwork_Cushion_Cover_Yellow_01.jpg?v=1733816181&width=3024",
            video: "https://www.youtube.com/results?search_query=Patchwork+Cushion+Cover"
          },
          {
            title: "Fabric Coil Basket",
            steps: ["Cut cloth into strips", "Wrap around rope", "Coil in circles", "Stitch to hold shape"],
            price: "₹80–₹200",
            img: "https://i.redd.it/finished-fabric-coil-rope-basket-measures-6-5-x-15-v0-z3z1v36t3qeb1.jpg?width=3000&format=pjpg&auto=webp&s=ce9fccde6b9aadceae5147e4a1b0ff0d2cb92b29",
            video: "https://www.youtube.com/results?search_query=Fabric+Coil+Basket"
          }
        ];
        break;

      default:
        type = "Mixed Waste";
        ideasList = [
          {
            title: "DIY Creative Wall Art",
            steps: ["Sort pieces", "Glue shapes", "Frame"],
            price: "₹120–₹250",
            img: "https://cdn.pixabay.com/photo/2022/03/05/14/16/craft-7049336_1280.jpg",
            video: "https://www.youtube.com/watch?v=o9X5E9OQnJE"
          },
        ];
    }

    setDetectedType(type);
    setIdeas(ideasList);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Card className="p-6 text-center brutalist-border-thick brutalist-shadow">
          <div className="flex flex-col items-center gap-4">
            <Sparkles className="w-10 h-10 text-primary" />
            <h2 className="text-3xl font-bold">AI Waste Craft Idea Generator</h2>
            <p className="text-muted-foreground">
              Upload an image of your waste and get creative recycling ideas instantly!
            </p>
          </div>

          {/* Upload Section */}
          <div className="mt-6">
            <label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-6 rounded-lg hover:bg-gray-100 transition">
              <Upload className="w-8 h-8 mb-2 text-gray-600" />
              <span className="text-gray-700 font-medium">Click to Upload Image</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>

          {image && (
            <div className="mt-6">
              <img
                src={image}
                alt="Uploaded Waste"
                className="w-full max-h-64 object-contain rounded-lg border"
              />
              <Button
                onClick={generateIdeas}
                className="mt-4 brutalist-border bg-green-600 hover:bg-green-700"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Generate Craft Ideas
              </Button>
            </div>
          )}
        </Card>

        {/* Results */}
        {ideas.length > 0 && (
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea, index) => (
              <Card
                key={index}
                className="p-5 flex flex-col justify-between brutalist-border hover:shadow-md transition-transform hover:scale-[1.02]"
              >
                <div>
                  <h4 className="text-lg font-bold mb-2">{idea.title}</h4>

                  {idea.img && (
                    <img
                      src={idea.img}
                      alt={idea.title}
                      className="w-full h-40 object-cover rounded-lg mb-3 border"
                    />
                  )}

                  {idea.price && (
                    <p className="text-green-700 font-medium mb-3">
                      💰 Estimated Price: {idea.price}
                    </p>
                  )}

                  <ol className="list-decimal ml-5 text-gray-600 space-y-1">
                    {idea.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>

                  {idea.video && (
                    <p
                      className="text-blue-600 underline cursor-pointer mt-3"
                      onClick={() => window.open(idea.video, "_blank")}
                    >
                      ▶️ Watch Video
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WasteIdeaGenerator;
