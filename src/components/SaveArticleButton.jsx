import { Bookmark } from "lucide-react";
import { toggleSavedArticle, useSavedArticles } from "../Pages/hooks/useSavedArticles";

/* eslint-disable react/prop-types */
const SaveArticleButton = ({ article }) => {
    const savedArticles = useSavedArticles();
    if (!article?._id || typeof article.title !== "string") return null;

    const saved = savedArticles.some(item => item._id === article._id);
    const action = saved ? "Remove from saved articles" : "Save for later";

    return (
        <button
            type="button"
            className="btn btn-circle btn-sm bg-base-100 text-blue-700 hover:bg-blue-100 shrink-0"
            aria-label={`${action}: ${article.title}`}
            title={action}
            aria-pressed={saved}
            onClick={() => toggleSavedArticle(article)}
        >
            <Bookmark size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
    );
};

export default SaveArticleButton;
