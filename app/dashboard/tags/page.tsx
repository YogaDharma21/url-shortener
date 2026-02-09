"use client";

import { useState } from "react";
import { Plus, Tag as TagIcon, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/shared/EmptyState";
import { useUiStore } from "@/stores/useUiStore";
import { cn } from "@/lib/utils";

interface Tag {
    id: string;
    name: string;
    color: string;
    count: number;
}

const colors = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#10b981",
    "#14b8a6",
    "#06b6d4",
    "#0ea5e9",
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#d946ef",
    "#ec4899",
    "#f43f5e",
];

export default function TagsPage() {
    const { showSuccess, showError } = useUiStore();
    const [tags, setTags] = useState<Tag[]>([
        { id: "1", name: "Marketing", color: "#3b82f6", count: 12 },
        { id: "2", name: "Social Media", color: "#ec4899", count: 8 },
        { id: "3", name: "Campaign", color: "#22c55e", count: 5 },
        { id: "4", name: "Personal", color: "#f59e0b", count: 3 },
    ]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [newTagName, setNewTagName] = useState("");
    const [newTagColor, setNewTagColor] = useState(colors[0]);

    const handleCreateTag = () => {
        if (!newTagName.trim()) {
            showError("Error", "Please enter a tag name");
            return;
        }

        const newTag: Tag = {
            id: Date.now().toString(),
            name: newTagName,
            color: newTagColor,
            count: 0,
        };

        setTags([...tags, newTag]);
        setNewTagName("");
        setDialogOpen(false);
        showSuccess("Tag created", `Successfully created "${newTagName}"`);
    };

    const handleDeleteTag = (id: string) => {
        setTags(tags.filter((t) => t.id !== id));
        showSuccess("Tag deleted", "Tag has been removed");
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Tags</h1>
                    <p className="text-muted-foreground">
                        Organize your links with tags
                    </p>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Tag
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create New Tag</DialogTitle>
                            <DialogDescription>
                                Add a new tag to organize your links
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="tagName">Tag Name</Label>
                                <Input
                                    id="tagName"
                                    placeholder="e.g., Marketing"
                                    value={newTagName}
                                    onChange={(e) =>
                                        setNewTagName(e.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Color</Label>
                                <div className="flex flex-wrap gap-2">
                                    {colors.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            className={cn(
                                                "w-8 h-8 rounded-full transition-transform hover:scale-110",
                                                newTagColor === color &&
                                                    "ring-2 ring-offset-2 ring-offset-background ring-primary",
                                            )}
                                            style={{ backgroundColor: color }}
                                            onClick={() =>
                                                setNewTagColor(color)
                                            }
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Preview</Label>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        style={{ backgroundColor: newTagColor }}
                                    >
                                        {newTagName || "Tag Name"}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button onClick={handleCreateTag}>
                                Create Tag
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Tags Grid */}
            {tags.length === 0 ? (
                <EmptyState
                    icon={TagIcon}
                    title="No tags yet"
                    description="Create your first tag to organize your links"
                    action={{
                        label: "Create Tag",
                        onClick: () => setDialogOpen(true),
                    }}
                />
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {tags.map((tag) => (
                        <Card key={tag.id} className="group">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{
                                                backgroundColor: tag.color,
                                            }}
                                        />
                                        <CardTitle className="text-lg">
                                            {tag.name}
                                        </CardTitle>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={() => handleDeleteTag(tag.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    {tag.count} links tagged
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
