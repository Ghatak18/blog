import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MDEditor from "@uiw/react-md-editor";
import {
  Box,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  Switch,
  FormControlLabel,
  Card,
  CardMedia,
  IconButton,
} from "@mui/material";
import { Save, CloudUpload, Delete } from "@mui/icons-material";
import type { Post, category } from "../../types";
import api from "../../api/client";

interface PostEditorProps {
  post?: Post | null; // null for new post, Post for editing
  isAdmin?: boolean;
}

const PostEditor = ({ post, isAdmin = false }: PostEditorProps) => {
  const navigate = useNavigate();
  const isEditing = !!post;

  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");
  const [categoryId, setCategoryId] = useState(post?.category?._id || "");
  const [selectedTags, setSelectedTags] = useState<string[]>(
    post?.tags?.map((t) => t._id) || [],
  );
  const [featuredImage, setFeaturedImage] = useState<{
    url: string;
    publicId: string;
  } | null>(
    post?.featuredImage && "publicId" in post.featuredImage
      ? (post.featuredImage as { url: string; publicId: string })
      : null,
  );
  const [status, setStatus] = useState<"draft" | "published">(
    post?.status || "draft",
  );
  const [seoTitle, setSeoTitle] = useState(post?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(
    post?.seoDescription || "",
  );

  const [categories, setCategories] = useState<category[]>([]);
  const [tags, setTags] = useState<{ _id: string; name: string }[]>([]);
  //const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch categories and tags
  useEffect(() => {
    const fetchData = async () => {
      //setLoading(true);
      try {
        const [catRes, tagRes] = await Promise.all([
          api.get("/categories"),
          api.get("/tags"), // You may need to add this endpoint
        ]);
        setCategories(catRes.data.data || []);
        setTags(tagRes.data.data || []);
      } catch (err) {
        console.error("Failed to fetch categories/tags:", err);
      }
    };
    fetchData();
  }, []);

  // Handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await api.post("/admin/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFeaturedImage(res.data.data);
    } catch (err) {
      setError("Failed to upload image");
      console.log(err);
    } finally {
      setUploading(false);
    }
  };

  // Remove featured image
  const handleRemoveImage = () => {
    setFeaturedImage(null);
  };

  // Submit
  const handleSubmit = async (saveStatus?: "draft" | "published") => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!content.trim()) {
      setError("Content is required");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const postData = {
      title,
      content,
      category: categoryId || undefined,
      tags: selectedTags,
      status: saveStatus || status,
      seoTitle: seoTitle || undefined,
      seoDescription: seoDescription || undefined,
    };

    try {
      if (isEditing && post) {
        await api.put(`/admin/posts/${post._id}`, postData);
        setSuccess("Post updated successfully!");
      } else {
        const res = await api.post("/admin/posts", postData);
        setSuccess("Post created successfully!");
        if (!isAdmin) {
          // Authors go back to homepage
          setTimeout(() => navigate("/"), 1000);
        } else {
          // Admins go to posts list
          setTimeout(
            () => navigate(`/admin/posts/${res.data.data._id}/edit`),
            500,
          );
        }
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save post';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const handleTagToggle = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId],
    );
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          {isEditing ? "Edit Post" : "Create New Post"}
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          {isAdmin && (
            <FormControlLabel
              control={
                <Switch
                  checked={status === "published"}
                  onChange={(e) =>
                    setStatus(e.target.checked ? "published" : "draft")
                  }
                />
              }
              label={status === "published" ? "Published" : "Draft"}
            />
          )}
          <Button
            variant="outlined"
            onClick={() => handleSubmit("draft")}
            disabled={saving}
            sx={{ borderRadius: "10px", fontWeight: 600 }}
          >
            Save Draft
          </Button>
          <Button
            variant="contained"
            startIcon={saving ? <CircularProgress size={20} /> : <Save />}
            onClick={() => handleSubmit(isAdmin ? status : "draft")}
            disabled={saving}
            sx={{ borderRadius: "10px", fontWeight: 600 }}
          >
            {isEditing ? "Update" : "Publish"}
          </Button>
        </Box>
      </Box>

      {/* Messages */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: "12px" }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>
          {success}
        </Alert>
      )}

      {/* Title */}
      <TextField
        label="Post Title"
        fullWidth
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{ mb: 3 }}
        slotProps={{
          input: { sx: { fontSize: "1.5rem", fontWeight: 700 } },
        }}
      />

      {/* Featured Image */}
      <Card sx={{ mb: 3, borderRadius: "16px", overflow: "visible" }}>
        {featuredImage ? (
          <Box sx={{ position: "relative" }}>
            <CardMedia
              component="img"
              height="300"
              image={featuredImage.url}
              alt="Featured"
              sx={{ objectFit: "cover" }}
            />
            <IconButton
              onClick={handleRemoveImage}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: "white",
                "&:hover": { bgcolor: "#fee" },
              }}
            >
              <Delete color="error" />
            </IconButton>
          </Box>
        ) : (
          <Box sx={{ p: 4, textAlign: "center" }}>
            <Button
              component="label"
              variant="outlined"
              startIcon={
                uploading ? <CircularProgress size={20} /> : <CloudUpload />
              }
              disabled={uploading}
              sx={{ borderRadius: "10px" }}
            >
              {uploading ? "Uploading..." : "Upload Featured Image"}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>
          </Box>
        )}
      </Card>

      {/* Category & Tags */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
        }}
      >
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryId}
            label="Category"
            onChange={(e) => setCategoryId(e.target.value)}
            sx={{ borderRadius: "10px" }}
          >
            <MenuItem value="">None</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat._id} value={cat._id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ flex: 1 }}>
          <Typography
            variant="body2"
            sx={{ mb: 1, fontWeight: 600, color: "text.secondary" }}
          >
            Tags
          </Typography>
          <Stack
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {tags.map((tag) => (
              <Chip
                key={tag._id}
                label={tag.name}
                onClick={() => handleTagToggle(tag._id)}
                color={selectedTags.includes(tag._id) ? "primary" : "default"}
                variant={selectedTags.includes(tag._id) ? "filled" : "outlined"}
                sx={{ fontWeight: 600, cursor: "pointer" }}
              />
            ))}
          </Stack>
        </Box>
      </Stack>

      {/* SEO Fields (Admin only) */}
      {isAdmin && (
        <Box sx={{ mb: 3, p: 2, bgcolor: "grey.50", borderRadius: "12px" }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
            SEO Settings (Optional)
          </Typography>
          <TextField
            label="SEO Title"
            fullWidth
            size="small"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            sx={{ mb: 1 }}
            slotProps={{
              htmlInput: { maxLength: 70 },
            }}
            helperText={`${seoTitle.length}/70`}
          />
          <TextField
            label="SEO Description"
            fullWidth
            size="small"
            multiline
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            slotProps={{
              htmlInput: { maxLength: 160 },
            }}
            helperText={`${seoDescription.length}/160`}
          />
        </Box>
      )}

      {/* Markdown Editor */}
      <Box sx={{ mb: 4 }} data-color-mode="light">
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
          Content (Markdown)
        </Typography>
        <MDEditor
          value={content}
          onChange={(val) => setContent(val || "")}
          height={500}
          preview="live"
        />
      </Box>
    </Box>
  );
};

export default PostEditor;
