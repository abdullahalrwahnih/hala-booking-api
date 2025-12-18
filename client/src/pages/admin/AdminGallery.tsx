import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLanguage } from "@/lib/i18n";
import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { Upload, Trash2, Plus, Image as ImageIcon } from "lucide-react";
import type { GalleryImage } from "@shared/schema";

export default function AdminGallery() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [deleteImageId, setDeleteImageId] = useState<string | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [captionEn, setCaptionEn] = useState("");
  const [captionAr, setCaptionAr] = useState("");
  const [category, setCategory] = useState("rooms");

  const { data: images, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/admin/gallery", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Upload failed");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setShowUploadDialog(false);
      resetUploadForm();
      toast({
        title: language === "ar" ? "تم الرفع" : "Uploaded",
        description: language === "ar" ? "تم رفع الصورة بنجاح" : "Image uploaded successfully",
      });
    },
    onError: () => {
      toast({
        title: t.common.error,
        description: language === "ar" ? "فشل في رفع الصورة" : "Failed to upload image",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Delete failed");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setDeleteImageId(null);
      toast({
        title: language === "ar" ? "تم الحذف" : "Deleted",
        description: language === "ar" ? "تم حذف الصورة بنجاح" : "Image deleted successfully",
      });
    },
  });

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Maximum file size is 10MB",
          variant: "destructive",
        });
        return;
      }
      setUploadFile(file);
      const reader = new FileReader();
      reader.onload = () => setUploadPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, [toast]);

  const resetUploadForm = () => {
    setUploadFile(null);
    setUploadPreview(null);
    setCaptionEn("");
    setCaptionAr("");
    setCategory("rooms");
  };

  const handleUpload = () => {
    if (!uploadFile) return;
    
    const formData = new FormData();
    formData.append("image", uploadFile);
    formData.append("captionEn", captionEn);
    formData.append("captionAr", captionAr);
    formData.append("category", category);
    
    uploadMutation.mutate(formData);
  };

  const categories = [
    { value: "rooms", label: t.gallery.rooms },
    { value: "pool", label: t.gallery.pool },
    { value: "restaurant", label: t.gallery.restaurant },
    { value: "lobby", label: t.gallery.lobby },
    { value: "outdoor", label: t.gallery.outdoor },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="font-serif text-2xl font-semibold" data-testid="text-admin-gallery-title">
            {t.admin.galleryManage}
          </h1>
          
          <Button onClick={() => setShowUploadDialog(true)} data-testid="button-upload-image">
            <Plus className="w-4 h-4 me-2" />
            {t.admin.uploadImage}
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-lg" />
            ))}
          </div>
        ) : images && images.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {images.map((image) => (
              <Card key={image.id} className="overflow-hidden group">
                <div className="relative aspect-square">
                  <img
                    src={image.imageUrl}
                    alt={language === "ar" ? image.captionAr || "" : image.captionEn || ""}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => setDeleteImageId(image.id)}
                      data-testid={`button-delete-${image.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-3">
                  <p className="text-sm truncate">
                    {language === "ar" ? image.captionAr : image.captionEn}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">{image.category}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <ImageIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                {language === "ar" ? "لا توجد صور في المعرض" : "No images in gallery"}
              </p>
            </CardContent>
          </Card>
        )}

        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.admin.uploadImage}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <input
                  type="file"
                  id="gallery-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="gallery-upload"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                >
                  {uploadPreview ? (
                    <img
                      src={uploadPreview}
                      alt="Preview"
                      className="max-h-full max-w-full object-contain rounded"
                    />
                  ) : (
                    <>
                      <Upload className="w-10 h-10 mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        {language === "ar" ? "انقر لاختيار صورة" : "Click to select image"}
                      </p>
                    </>
                  )}
                </label>
              </div>

              <div>
                <Label>{t.admin.imageCaptionEn}</Label>
                <Input
                  value={captionEn}
                  onChange={(e) => setCaptionEn(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>{t.admin.imageCaptionAr}</Label>
                <Input
                  value={captionAr}
                  onChange={(e) => setCaptionAr(e.target.value)}
                  className="mt-1"
                  dir="rtl"
                />
              </div>

              <div>
                <Label>{t.admin.imageCategory}</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
                {t.common.cancel}
              </Button>
              <Button
                onClick={handleUpload}
                disabled={!uploadFile || uploadMutation.isPending}
              >
                {uploadMutation.isPending ? t.common.loading : t.admin.uploadImage}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteImageId} onOpenChange={() => setDeleteImageId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {language === "ar" ? "حذف الصورة" : "Delete Image"}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {language === "ar" 
                  ? "هل أنت متأكد من حذف هذه الصورة؟ لا يمكن التراجع عن هذا الإجراء."
                  : "Are you sure you want to delete this image? This action cannot be undone."
                }
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t.common.cancel}</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteImageId && deleteMutation.mutate(deleteImageId)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {t.common.delete}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
}
