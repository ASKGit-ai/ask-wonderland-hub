import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, AlertTriangle, ArrowUpDown } from "lucide-react";

const inventory = [
  { id: "1", title: "React Mastery Book", sku: "BK-RM-001", stock: 24, threshold: 5, variations: "Paperback, eBook" },
  { id: "2", title: "Startup Toolkit", sku: "DG-ST-001", stock: 100, threshold: 10, variations: "Basic, Pro" },
  { id: "3", title: "UI Kit Bundle", sku: "DS-UK-001", stock: 50, threshold: 5, variations: "—" },
  { id: "4", title: "Business Planner", sku: "ST-BP-001", stock: 3, threshold: 5, variations: "A5, A4" },
  { id: "5", title: "Coding Basics for Kids", sku: "BK-CK-001", stock: 2, threshold: 5, variations: "English, Hindi" },
];

export default function Inventory() {
  const lowStock = inventory.filter((i) => i.stock <= i.threshold);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Inventory</h1>
        <p className="text-muted-foreground">Track stock levels and manage product variations.</p>
      </div>

      {lowStock.length > 0 && (
        <Card className="border-destructive/30 bg-destructive/5 shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-destructive flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4" /> Low Stock Alerts ({lowStock.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowStock.map((item) => (
                <Badge key={item.id} variant="destructive" className="gap-1">
                  {item.title}: {item.stock} left
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>
                  <span className="flex items-center gap-1">Stock <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
                <TableHead>Threshold</TableHead>
                <TableHead>Variations</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Update Stock</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => {
                const isLow = item.stock <= item.threshold;
                return (
                  <TableRow key={item.id} className={isLow ? "bg-destructive/5" : ""}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{item.sku}</TableCell>
                    <TableCell className={isLow ? "text-destructive font-bold" : "font-semibold"}>{item.stock}</TableCell>
                    <TableCell className="text-muted-foreground">{item.threshold}</TableCell>
                    <TableCell className="text-sm">{item.variations}</TableCell>
                    <TableCell>
                      {isLow ? (
                        <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" /> Low</Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">In Stock</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Input type="number" className="w-20 h-8 text-sm" defaultValue={item.stock} />
                        <Button size="sm" variant="outline" className="h-8">Update</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
