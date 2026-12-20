import { useState } from "react";
import {addCommentArticle, getArticle} from "../../redux/actions/article.actions"
import {useDispatch, useSelector} from "react-redux"
import {EditDeleteComment} from "./EditDeleteComment";
import {isEmpty} from "../../Utils"


interface User {
  _id: string;
  name: string;
  picture?: string;
}

interface Comment {
  _id: string;
  commenterId: string;
  commenterName: string;
  text: string;
  articleId?: string;
}

interface Article {
  _id: string;
  comments?: Comment[];
}

/** État Redux minimal pour ce composant */
interface RootState {
  userReducer: User;
  articleReducer: Article;
  allUsersReducer: User[];
}

export const Comments = (commentProps: Comment) => {

  type appDispatch = () => any

  const [commentText, setCommentText] = useState("")
  const user = useSelector((state: RootState) => state.userReducer)
  const article = useSelector((state: RootState) => state.articleReducer)
  const users = useSelector((state: RootState) => state.allUsersReducer)
  const useAppDispatch = () => useDispatch<appDispatch>()
  const dispatch = useAppDispatch()

  const handleComments = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      if (commentText) {
          addCommentArticle(article._id, commentProps.commenterId, user._id, commentText, user.name, dispatch)
              .then(()=> getArticle(article._id, dispatch))
              .then(()=> setCommentText(""))
      }
  }

return (
  <div>
      {article.comments?.map((comment: Comment)=> {
          return (
              <div key={comment._id}>
                  <div>
                      <img src={!isEmpty(users[0]) && users.map((user: User)=> {
                          if(user._id === comment.commenterId) return user.picture
                          else return null
                      })
                      .join("")
                      }
                      />
                  </div>

                  <div>
                      <h3>{comment.commenterName}</h3>
                  </div>
                  <p>{comment.text}</p>
                  <EditDeleteComment _id={comment._id}
                    articleId={comment.articleId}
                    commenterId={comment.commenterId}
                    text={comment.text}
                  />
              </div>
          )
      })}

      {user._id && (
          <form action='' onSubmit={handleComments}>
              <input
              type="text"
              name='text'
              onChange={(e)=> setCommentText(e.target.value)}
              value={commentText}
              placeholder="Laisser un commentaire"
              />
              <br/>
              <input type="submit" value="Envoyer" />
          </form>
          )
      }
  </div>
)
}
