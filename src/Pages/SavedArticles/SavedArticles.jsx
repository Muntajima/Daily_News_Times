import { useContext } from "react";
import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import AuthContext from "../../Context/AuthContext";
import SaveArticleButton from "../../components/SaveArticleButton";
import { useSavedArticles } from "../hooks/useSavedArticles";

const SavedArticles = () => {
    const articles = useSavedArticles();
    const { user } = useContext(AuthContext);

    return (
        <main className="mx-auto max-w-3xl px-4 pt-20 pb-12">
            <h1 className="text-3xl font-bold mb-6">Saved articles</h1>
            {articles.length === 0 ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                    <Bookmark size={36} className="text-blue-600" aria-hidden="true" />
                    <p>Use the bookmark button on an article to save it here.</p>
                    <Link to="/allnews" className="btn btn-primary">Browse articles</Link>
                </div>
            ) : (
                <ul className="divide-y divide-base-300">
                    {articles.map(article => (
                        <li key={article._id} className="flex items-center gap-4 py-5">
                            {article.image && (
                                <img src={article.image} alt="" className="w-20 h-20 sm:w-32 rounded-lg object-cover" />
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm opacity-70">{article.publisher}</p>
                                <h2 className="text-lg font-bold break-words">{article.title}</h2>
                                {article.isPremium && !user?.hasSubscription ? (
                                    <Link to="/subcription" className="link link-primary">Subscribe to read</Link>
                                ) : (
                                    <Link to={`/news/${article._id}`} className="link link-primary">
                                        {user ? "Read article" : "Sign in to read"}
                                    </Link>
                                )}
                            </div>
                            <SaveArticleButton article={article} />
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default SavedArticles;
