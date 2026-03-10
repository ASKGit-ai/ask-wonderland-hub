import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Plus, Package, Edit, Trash2, Eye, EyeOff } from "lucide-react";

const mockProducts = [
  { id: "1", title: "React Mastery Book", category: "Books", price: 499, stock: 24, sku: "BK-RM-001", published: true },
  { id: "2", title: "Startup Toolkit", category: "Digital", price: 799, stock: 100, sku: "DG-ST-001", published: true },
  { id: "3", title: "UI Kit Bundle", category: "Design", price: 1299, stock: 50, sku: "DS-UK-001", published: false },
  { id: "4", title: "Business Planner", category: "Stationery", price: 349, stock: 3, sku: "ST-BP-001", published: true },
];

export default function Products() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Product Added", description: "Your product has been listed successfully." });
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">Manage your product listings and inventory.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Add New Product</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-2">
                <Label>Product Title *</Label>
                <Input required placeholder="Product name" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Product description" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Price (₹) *</Label>
                  <Input type="number" required placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>Compare At Price (₹)</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="e.g. Books, Digital" />
                </div>
                <div className="space-y-2">
                  <Label>SKU</Label>
                  <Input placeholder="SKU-001" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Stock Quantity *</Label>
                  <Input type="number" required placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label>Shipping Weight (kg)</Label>
                  <Input type="number" step="0.01" placeholder="0.5" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Tags (comma separated)</Label>
                <Input placeholder="bestseller, new, trending" />
              </div>
              <div className="space-y-2">
                <Label>Product Images</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center text-muted-foreground text-sm">
                  Drag & drop images or click to upload
                </div>
              </div>
              <Button type="submit" className="w-full">Add Product</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProducts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>₹{p.price}</TableCell>
                  <TableCell>
                    <span className={p.stock <= 5 ? "text-destructive font-semibold" : ""}>
                      {p.stock}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">{p.sku}</TableCell>
                  <TableCell>
                    {p.published ? (
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 gap-1"><Eye className="h-3 w-3" /> Live</Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1"><EyeOff className="h-3 w-3" /> Draft</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
