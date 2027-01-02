import { useSyncExternalStore } from "react";
import { toast } from "react-toastify";

const storageKey = "news-times:saved-articles";
const listeners = new Set();

function readArticles() {
    try {
        const articles = JSON.parse(localStorage.getItem(storageKey));
        if (!Array.isArray(articles)) return [];
        return articles.filter(article =>
            typeof article?._id === "string" && article._id && typeof article.title === "string" &&
            (article.publisher == null || typeof article.publisher === "string") &&
            (article.image == null || typeof article.image === "string")
        );
    } catch {
        return [];
    }
}

let savedArticles = readArticles();

function notifyListeners() {
    listeners.forEach(listener => listener());
}

window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) {
        savedArticles = readArticles();
        notifyListeners();
    }
});

function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useSavedArticles() {
    return useSyncExternalStore(subscribe, () => savedArticles);
}

export function toggleSavedArticle(article) {
    const { _id, title, publisher, image, isPremium } = article;
    if (!_id || typeof title !== "string") return;
    const alreadySaved = savedArticles.some(item => item._id === _id);
    const updated = alreadySaved
        ? savedArticles.filter(item => item._id !== _id)
        : [{ _id, title, publisher, image, isPremium }, ...savedArticles];

    try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
        toast.error("Could not update saved articles. Check your browser storage and try again.");
        return;
    }
    savedArticles = updated;
    notifyListeners();
}
