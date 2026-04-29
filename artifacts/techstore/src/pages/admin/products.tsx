import { AdminLayout } from "@/components/layout/AdminLayout";
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { formatKES } from "@/lib/currency";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  X, 
  ChevronRight,
  Package,
  DollarSign,
  Tag,
  Settings,
  Image as ImageIcon,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useForm, useFieldArray } from "react-hook-form";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["admin", "products", search],
    queryFn: () => apiFetch<any>(`/products?limit=50&q=${search}`),
  });

  const { data: categories } = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => apiFetch<any[]>("/categories"),
  });

  const form = useForm({
    defaultValues: {
      name: "",
      brand: "",
      price: 0,
      compareAtPrice: 0,
      stockQty: 0,
      categoryId: 1,
      sku: "",
      shortDescription: "",
      description: "",
      imageUrl: "",
      additionalImages: "",
      isFeatured: false,
      isNew: false,
      isAuthorizedDealer: false,
      highlights: [{ value: "" }],
      specifications: [
        { key: "Processor", value: "" },
        { key: "RAM", value: "" },
        { key: "Storage", value: "" },
        { key: "Display", value: "" },
        { key: "GPU", value: "" },
        { key: "Warranty", value: "1 Year Manufacturer Warranty" },
      ],
    },
  });

  const { fields: highlightFields, append: appendHighlight, remove: removeHighlight } = useFieldArray({
    control: form.control,
    name: "highlights",
  });

  const { fields: specFields, append: appendSpec, remove: removeSpec } = useFieldArray({
    control: form.control,
    name: "specifications",
  });

  const createProductMutation = useMutation({
    mutationFn: (data: any) => apiFetch("/products", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product created successfully");
      setIsSheetOpen(false);
      form.reset();
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: (data: any) =>
      apiFetch(`/products/${editingProduct.id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product updated successfully");
      setIsSheetOpen(false);
      setEditingProduct(null);
      form.reset();
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id: number) => apiFetch(`/products/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product deleted successfully");
    },
  });

  const onSubmit = (values: any) => {
    // Transform data for API
    const tags = values.highlights
      .map((h: any) => h.value)
      .filter((v: string) => v.trim() !== "");
    
    const specs: Record<string, string> = {};
    values.specifications.forEach((s: any) => {
      if (s.key && s.value) {
        specs[s.key] = s.value;
      }
    });

    // Handle additional images
    const imagesArray = values.additionalImages
      .split("\n")
      .map((url: string) => url.trim())
      .filter((url: string) => url !== "");

    const payload = {
      name: values.name,
      brand: values.brand,
      price: values.price,
      compareAtPrice: values.compareAtPrice || null,
      stockQty: values.stockQty,
      categoryId: parseInt(values.categoryId),
      sku: values.sku,
      description: values.description,
      shortDescription: values.shortDescription,
      imageUrl: values.imageUrl,
      images: JSON.stringify(imagesArray),
      isFeatured: values.isFeatured,
      isNew: values.isNew,
      tags: JSON.stringify(tags),
      specs: JSON.stringify(specs),
      metadata: JSON.stringify({
        isAuthorizedDealer: values.isAuthorizedDealer
      })
    };

    if (editingProduct) {
      updateProductMutation.mutate(payload);
    } else {
      createProductMutation.mutate(payload);
    }
  };

  const openEditSheet = (product: any) => {
    setEditingProduct(product);
    
    // Parse JSON fields
    let highlights = [{ value: "" }];
    try {
      if (product.tags) {
        const parsedTags = typeof product.tags === 'string' ? JSON.parse(product.tags) : product.tags;
        if (Array.isArray(parsedTags) && parsedTags.length > 0) {
          highlights = parsedTags.map(t => ({ value: t }));
        }
      }
    } catch (e) {}

    let specifications = [
      { key: "Processor", value: "" },
      { key: "RAM", value: "" },
      { key: "Storage", value: "" },
      { key: "Display", value: "" },
      { key: "GPU", value: "" },
      { key: "Warranty", value: "1 Year Manufacturer Warranty" },
    ];
    try {
      if (product.specs) {
        const parsedSpecs = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs;
        if (parsedSpecs && typeof parsedSpecs === 'object') {
          const specEntries = Object.entries(parsedSpecs).map(([key, value]) => ({ key, value: String(value) }));
          if (specEntries.length > 0) {
            specifications = specEntries;
          }
        }
      }
    } catch (e) {}

    let additionalImagesStr = "";
    try {
      if (product.images) {
        const parsedImages = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
        if (Array.isArray(parsedImages)) {
          additionalImagesStr = parsedImages.join("\n");
        }
      }
    } catch (e) {}

    let isAuthorizedDealer = false;
    try {
      if (product.metadata) {
        const parsedMetadata = typeof product.metadata === 'string' ? JSON.parse(product.metadata) : product.metadata;
        isAuthorizedDealer = !!parsedMetadata?.isAuthorizedDealer;
      }
    } catch (e) {}

    form.reset({
      name: product.name || "",
      brand: product.brand || "",
      price: product.price || 0,
      compareAtPrice: product.compareAtPrice || 0,
      stockQty: product.stockQty || 0,
      categoryId: product.categoryId || 1,
      sku: product.sku || "",
      shortDescription: product.shortDescription || "",
      description: product.description || "",
      imageUrl: product.imageUrl || "",
      additionalImages: additionalImagesStr,
      isFeatured: !!product.isFeatured,
      isNew: !!product.isNew,
      isAuthorizedDealer,
      highlights,
      specifications,
    });
    setIsSheetOpen(true);
  };

  const getStockBadge = (qty: number) => {
    if (qty <= 0) return <Badge variant="destructive">Out of Stock</Badge>;
    if (qty <= 5) return <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">Low Stock ({qty})</Badge>;
    return <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100">In Stock ({qty})</Badge>;
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products Management</h1>
          <p className="text-muted-foreground">Manage your store's inventory and product details.</p>
        </div>
        <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700" onClick={() => {
          setEditingProduct(null);
          form.reset({
            name: "",
            brand: "",
            price: 0,
            compareAtPrice: 0,
            stockQty: 0,
            categoryId: 1,
            sku: "",
            shortDescription: "",
            description: "",
            imageUrl: "",
            additionalImages: "",
            isFeatured: false,
            isNew: false,
            isAuthorizedDealer: false,
            highlights: [{ value: "" }],
            specifications: [
              { key: "Processor", value: "" },
              { key: "RAM", value: "" },
              { key: "Storage", value: "" },
              { key: "Display", value: "" },
              { key: "GPU", value: "" },
              { key: "Warranty", value: "1 Year Manufacturer Warranty" },
            ],
          });
          setIsSheetOpen(true);
        }}>
          <Plus className="h-4 w-4" /> Add Product
        </Button>
      </div>

      <div className="flex items-center gap-2 mt-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products by name, brand or SKU..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-xl mt-6 bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-zinc-50">
            <TableRow>
              <TableHead className="w-[400px]">Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock Status</TableHead>
              <TableHead>Badges</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-12 w-full" /></TableCell>
                  <TableCell><Skeleton className="h-12 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-12 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-12 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-12 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-12 w-10 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : (
              productsData?.products?.map((product: any) => (
                <TableRow key={product.id} className="hover:bg-zinc-50/50">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg border bg-zinc-50 flex items-center justify-center overflow-hidden shrink-0">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt="" className="h-full w-full object-contain p-1" />
                        ) : (
                          <Package className="h-5 w-5 text-zinc-400" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-zinc-900 font-semibold line-clamp-1">{product.name}</span>
                        <span className="text-xs text-zinc-500">{product.brand} • {product.sku || "No SKU"}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">
                      {categories?.find(c => c.id === product.categoryId)?.name || `ID: ${product.categoryId}`}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-zinc-900">
                    {formatKES(product.price)}
                  </TableCell>
                  <TableCell>
                    {getStockBadge(product.stockQty)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {product.isFeatured && (
                        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200 text-[10px] h-5">FEATURED</Badge>
                      )}
                      {product.isNew && (
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200 text-[10px] h-5">NEW</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => openEditSheet(product)}>
                          <Edit className="mr-2 h-4 w-4 text-blue-600" /> Edit Product
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => {
                            if (confirm("Are you sure you want to delete this product?")) {
                              deleteProductMutation.mutate(product.id);
                            }
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete Product
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
            {productsData?.products?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                  <div className="flex flex-col items-center gap-2">
                    <Package className="h-10 w-10 text-zinc-200" />
                    <p>No products found matching your search</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="sm:max-w-4xl p-0 flex flex-col gap-0 border-l">
          <SheetHeader className="p-6 border-b shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <SheetTitle className="text-xl">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </SheetTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {editingProduct ? `Updating ${editingProduct.name}` : "Fill in the details to create a new product catalog entry."}
                </p>
              </div>
            </div>
          </SheetHeader>

          <ScrollArea className="flex-grow">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 space-y-10">
                {/* Section 1: Basic Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Package className="h-4 w-4" />
                    </div>
                    <span>Section 1: Basic Information</span>
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product Name <span className="text-destructive">*</span></FormLabel>
                        <FormControl><Input placeholder="e.g. MacBook Pro 16-inch M3 Max" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="brand"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Brand <span className="text-destructive">*</span></FormLabel>
                          <FormControl><Input placeholder="e.g. Apple" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="categoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category <span className="text-destructive">*</span></FormLabel>
                          <Select 
                            onValueChange={(val) => field.onChange(parseInt(val))} 
                            value={field.value.toString()}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories?.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id.toString()}>
                                  {cat.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="sku"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>SKU / Model Number</FormLabel>
                          <FormControl><Input placeholder="e.g. MK183LL/A" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stockQty"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Stock Quantity</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="shortDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Short Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Brief selling summary (used in search results and meta)" 
                            className="min-h-[60px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>Shown in product lists and quick views.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Separator />

                {/* Section 2: Pricing */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <span>Section 2: Pricing & Promotion</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price in KES <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="compareAtPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Compare At Price (Strike-through)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                          </FormControl>
                          <FormDescription>Leave at 0 if no discount.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-2">
                    <FormField
                      control={form.control}
                      name="isFeatured"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">Featured Product</FormLabel>
                            <FormDescription>Show on homepage and featured lists.</FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="isNew"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">New Arrival</FormLabel>
                            <FormDescription>Display "NEW" badge on the product card.</FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Section 3: Product Highlights */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Tag className="h-4 w-4" />
                    </div>
                    <span>Section 3: Key Selling Highlights</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Add 3–5 bullet points customers will see first (e.g., 'M3 Max chip with 40-core GPU').</p>
                  
                  <div className="space-y-3">
                    {highlightFields.map((field, index) => (
                      <div key={field.id} className="flex gap-2">
                        <FormField
                          control={form.control}
                          name={`highlights.${index}.value`}
                          render={({ field }) => (
                            <FormItem className="flex-1">
                              <FormControl>
                                <Input placeholder={`Highlight ${index + 1}`} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeHighlight(index)}
                          className="text-zinc-400 hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 gap-2 border-dashed border-zinc-300"
                      onClick={() => appendHighlight({ value: "" })}
                    >
                      <Plus className="h-4 w-4" /> Add Highlight
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Section 4: Specifications */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Settings className="h-4 w-4" />
                    </div>
                    <span>Section 4: Technical Specifications</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Enter spec name and value. These appear as chips on cards and in spec tables.</p>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-[1fr_2fr_40px] gap-2 px-1">
                      <span className="text-xs font-medium text-zinc-500 uppercase">Label</span>
                      <span className="text-xs font-medium text-zinc-500 uppercase">Value</span>
                    </div>
                    {specFields.map((field, index) => (
                      <div key={field.id} className="grid grid-cols-[1fr_2fr_40px] gap-2">
                        <FormField
                          control={form.control}
                          name={`specifications.${index}.key`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input list="spec-suggestions" placeholder="e.g. RAM" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`specifications.${index}.value`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="e.g. 16GB DDR5" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeSpec(index)}
                          className="text-zinc-400 hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <datalist id="spec-suggestions">
                      <option value="Processor" />
                      <option value="RAM" />
                      <option value="Storage" />
                      <option value="Display" />
                      <option value="GPU" />
                      <option value="Battery" />
                      <option value="OS" />
                      <option value="Weight" />
                      <option value="Color" />
                      <option value="Warranty" />
                    </datalist>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 gap-2 border-dashed border-zinc-300"
                      onClick={() => appendSpec({ key: "", value: "" })}
                    >
                      <Plus className="h-4 w-4" /> Add Specification
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Section 5: Media & Description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <ImageIcon className="h-4 w-4" />
                    </div>
                    <span>Section 5: Media & Content</span>
                  </div>

                  <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Image URL</FormLabel>
                        <FormControl><Input placeholder="https://example.com/image.jpg" {...field} /></FormControl>
                        <FormDescription>The main photo shown on product cards and lists.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="additionalImages"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Image URLs</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="https://example.com/image2.jpg&#10;https://example.com/image3.jpg" 
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>One URL per line. Used in the product gallery.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Detailed product overview, features, and benefits..." 
                            className="min-h-[200px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>Shown in the Description tab on the product page.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="rounded-xl bg-zinc-50 border p-6 space-y-4">
                  <div className="flex items-center gap-2 text-zinc-900 font-semibold">
                    <ShieldCheck className="h-5 w-5 text-emerald-600" />
                    <span>Warranty & Trust Indicators</span>
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="isAuthorizedDealer"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg bg-white border p-4">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <FormLabel className="text-base">Authorized Dealer</FormLabel>
                            <CheckCircle2 className="h-4 w-4 text-blue-500 fill-blue-50" />
                          </div>
                          <FormDescription>Show the 'Authorized Dealer' trust badge.</FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  
                  <p className="text-xs text-zinc-500 italic">
                    Note: Warranty information is set in the Specifications section above under the "Warranty" label.
                  </p>
                </div>
              </form>
            </Form>
          </ScrollArea>

          <SheetFooter className="p-6 border-t shrink-0 bg-white">
            <div className="flex w-full gap-3">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setIsSheetOpen(false)}
                type="button"
              >
                Cancel
              </Button>
              <Button 
                className="flex-[2] bg-emerald-600 hover:bg-emerald-700" 
                onClick={form.handleSubmit(onSubmit)}
                disabled={createProductMutation.isPending || updateProductMutation.isPending}
              >
                {createProductMutation.isPending || updateProductMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4 rounded-full animate-pulse bg-white/20" /> 
                    Saving...
                  </span>
                ) : (
                  editingProduct ? "Update Product" : "Save Product"
                )}
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </AdminLayout>
  );
}
