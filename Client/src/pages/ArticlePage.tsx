import { useEffect } from "react";
import { getArticle } from "../redux/actions/article.actions";
import { useDispatch, useSelector } from "react-redux";
import { Comments } from "../components/comments/Comments";

interface Article {
  _id: string;
  picture: string;
  name: string;
  typeArticle: string;
  groupe: string;
  price: string;
  likers: string[];
  dislikers: string[];
  comments: Comment[];
}

interface Comment {
  _id: string;
  commenterId: string;
  commenterName: string;
  text: string;
  articleId?: string;
}

interface RootState {
  articleReducer: Article;
}

export const ArticlePage = () => {
    type appDispatch = () => any
    const article = useSelector((state: RootState) => state.articleReducer)
    const useAppDispatch = () => useDispatch<appDispatch>()
    const dispatch = useAppDispatch()
  
    useEffect(()=> {
      getArticle(article._id, dispatch)
    })
  
    return (
      <div>
        <h2>{article.name}</h2>
        <img src={article.picture}/>
        <h3>{article.typeArticle}</h3>
        <h3>{article.groupe}</h3>
        <h3>{article.price}</h3>

        <div>
          <span>{article.likers}</span>
          <span>{article.dislikers}</span>
        </div>
  
        <div>
          {article.comments.map((comment: Comment) => (
            <Comments key={comment._id} {...comment} />
          ))}
        </div>
      </div>
    )
  }          
  

  

