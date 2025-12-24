// src/components/ListProductForm.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Upload, Package, Tag } from "lucide-react";
import { motion } from "framer-motion";

interface ListProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onProductAdded: (product: {
    title: string;
    price: string;
    imageFile: File | null; // ← Important: pass the actual file
    category: string;
    ecoPoints: number;
  }) => void;
}

const ListProductForm = ({ isOpen, onClose, onProductAdded }: ListProductFormProps) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("craft");
  const [ecoPoints, setEcoPoints] = useState("10");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);

      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !price || !imageFile) {
      alert("Please fill title, price, and upload an image!");
      return;
    }

    // Pass the actual file and data to parent
    onProductAdded({
      title,
      price,
      imageFile, // ← This is the key fix
      category,
      ecoPoints: parseInt(ecoPoints),
    });

    // Reset form
    setTitle("");
    setPrice("");
    setCategory("craft");
    setEcoPoints("10");
    setImageFile(null);
    setImagePreview(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Tag className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">List Your Item</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-6 h-6" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Title & Price */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="title">Product Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g. Handmade Bottle Lamp"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="150"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Category & Eco Points */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label>Category *</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="craft">Finished Craft</SelectItem>
                    <SelectItem value="material">Raw Material</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Eco Points *</Label>
                <Input
                  type="number"
                  placeholder="10"
                  value={ecoPoints}
                  onChange={(e) => setEcoPoints(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <Label>Product Image *</Label>
              <div className="mt-3">
                {!imagePreview ? (
                  <label className="block cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="border-4 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-green-500 hover:bg-green-50 transition-all">
                      <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-xl font-medium text-gray-600">Click to upload image</p>
                      <p className="text-sm text-gray-500 mt-2">JPG, PNG up to 10MB</p>
                    </div>
                  </label>
                ) : (
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full max-w-md rounded-2xl shadow-lg object-cover"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 rounded-full"
                      onClick={removeImage}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-4 pt-6">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 py-6 text-lg">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 py-6 text-lg">
                <Package className="w-6 h-6 mr-2" />
                List Product
              </Button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default ListProductForm;