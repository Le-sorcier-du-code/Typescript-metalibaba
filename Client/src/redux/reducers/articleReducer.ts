import {GET_ARTICLE, UPDATE_ARTICLE, UPLOAD_ARTICLE_PICTURE, DELETE_ARTICLE,
    LIKE_ARTICLE, UNLIKE_ARTICLE, DISLIKE_ARTICLE, UNDISLIKE_ARTICLE,
   EDIT_COMMENT, DELETE_COMMENT} 
   from "../actions/article.actions";

   type Article = {
    articleId: string,
    picture: string,
    name: string,
    typeArticle: string,
    groupe: string,
    price: string
    likers:[string],
    dislikers:[string],
    comments: []
}

interface Comment {
  _id: string;
  commenterId: string;
  commenterName: string;
  text: string;
  articleId?: string;
}

type ArticleAction =
  | { type: typeof GET_ARTICLE; payload: Article[] }
  | {
      type: typeof UPDATE_ARTICLE;
      payload: {
        articleId: string;
        name: string;
        typeArticle: string;
        groupe: string;
        price: string;
      };
    }
  | {
      type: typeof UPLOAD_ARTICLE_PICTURE;
      payload: { articleId: string; picture: string };
    }
  | { type: typeof DELETE_ARTICLE; payload: { articleId: string } }
  | {
      type: typeof LIKE_ARTICLE;
      payload: { articleId: string; userId: string };
    }
  | {
      type: typeof UNLIKE_ARTICLE;
      payload: { articleId: string; userId: string };
    }
  | {
      type: typeof DISLIKE_ARTICLE;
      payload: { articleId: string; userId: string };
    }
  | {
      type: typeof UNDISLIKE_ARTICLE;
      payload: { articleId: string; userId: string };
    }
  | {
      type: typeof EDIT_COMMENT;
      payload: { articleId: string; commentId: string; text: string };
    }
  | {
      type: typeof DELETE_COMMENT;
      payload: { articleId: string; commentId: string };
    };

const initialState:Article[] = []
   
export const articleReducer = (state = initialState, action: ArticleAction ) => {
    switch(action.type) {
       case GET_ARTICLE:
           return action.payload
       case UPDATE_ARTICLE:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId) {
                   return {
                       ...article,
                       name: action.payload.name,
                       typeArticle: action.payload.typeArticle,
                       groupe: action.payload.groupe,
                       price: action.payload.price
                   }
               } else return article
           })
       case UPLOAD_ARTICLE_PICTURE:
           return state.map((article:Article)=> {
               if (article.articleId === action.payload.articleId) {
                   return {
                       picture: action.payload.picture
                   } 
               } else return article
           })
       case DELETE_ARTICLE:
           return state.filter((article:Article) => 
           article.articleId !== action.payload.articleId)
       case EDIT_COMMENT:
           return state.map((article:Article) => {
               if(article.articleId === action.payload.articleId) {
                   return {
                       ...article,
                       comments: article.comments.map((comment: Comment) => {
                           if (comment._id === action.payload.commentId) {
                               return {
                                   ...comment,
                                   text: action.payload.text 
                               }
                           } else {
                               return comment
                           }
                       })
                   }
               } else return article
           })
       case DELETE_COMMENT:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId) {
                   return {
                       ...article,
                       comments: article.comments.filter((comment: Comment) =>
                       comment._id !== action.payload.commentId)
                   }
               } else return article
           })
       case LIKE_ARTICLE:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId)
                   return {
                       ...article,
                       likers: [action.payload.userId, ...article.likers]
                   }
           })
       case DISLIKE_ARTICLE:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId)
                   return {
                       ...article,
                       likers: [action.payload.userId, ...article.dislikers]
                   }
           })
       case UNLIKE_ARTICLE:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId)
                   return {
                       ...article,
                       likers: article.likers.filter((id:string) =>
                       id !== action.payload.userId)
                   }
               return article
           })
       case UNDISLIKE_ARTICLE:
           return state.map((article:Article) => {
               if (article.articleId === action.payload.articleId)
                   return {
                       ...article,
                       dislikers: article.dislikers.filter((id:string) => 
                       id !== action.payload.userId)
                   }
               return article
            })   
       default:
           return state          
   }
}