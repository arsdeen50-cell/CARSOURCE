import { Button } from "@/components/ui/button";
import { Edit, Trash2, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ContentCardProps {
  image?: string;
  video?: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ContentCard({
  image,
  video,
  title,
  subtitle,
  tags,
  onEdit,
  onDelete,
}: ContentCardProps) {
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card card-hover group">
      {/* Media */}
      <div className="relative aspect-video bg-secondary overflow-hidden">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {video && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50">
            <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-primary-foreground ml-1" />
            </div>
          </div>
        )}
        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <Button
              size="icon"
              variant="secondary"
              className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-gold hover:text-primary-foreground"
              onClick={onEdit}
            >
              <Edit className="w-4 h-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              size="icon"
              variant="secondary"
              className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground"
              onClick={onDelete}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground mb-3">{subtitle}</p>}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-gold/10 text-gold border-gold/20">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
