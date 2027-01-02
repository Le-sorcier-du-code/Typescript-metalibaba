import { useState, useEffect, useContext } from "react";
import {deleteCommentArticle, editCommentArticle} from "../../redux/actions/article.actions"
import {useDispatch} from "react-redux"
import { UidContext } from "../AppContext";
import type { Dispatch } from "redux";


type props = {
  _id: string,
  articleId: string,
  commenterId: string,
  text: string
}

export const EditDeleteComment = (props: props) => {
  const dispatch = useDispatch<Dispatch>();

  const [isAuthor, setIsAuthor] = useState(false)
  const [edit, setEdit] = useState(false)
  const [commentText, setCommentText] = useState(props.text)
  const uid = useContext(UidContext)

  const handleEdit = (e: React.FormEvent<HTMLFormElement>)=> {
    e.preventDefault()

    if (commentText) {
        editCommentArticle(props.articleId, props._id, commentText, dispatch)
        setCommentText("")
        setEdit(false)
    }
}

  const handleDelete = () => {
      deleteCommentArticle(props.articleId, props._id, dispatch)
  }

  useEffect(()=> {
      const checkAuthor = () => {
          if (uid === props.commenterId) {
              setIsAuthor(true)
          }
      }
      checkAuthor()
  }, [uid, props.commenterId])

  return (
    <div>
        {isAuthor && edit === false && (
            <span onClick={()=> setEdit(!edit)}>
                Editer
            </span>
        )}
        {isAuthor && edit && (
            <form action='' onSubmit={handleEdit}>
                <label htmlFor='text' onClick={()=> setEdit(!edit)}>
                    Annuler les modifications
                </label>
                <br/>
                <input type="text" name='text' onChange={(e)=> setCommentText(e.target.value)}
                defaultValue={props.text}/>
                <input type="submit" value="Valider les modifications"/>
                <br/>
            </form>
        )}
        {isAuthor && (
            <span onClick={()=> {
                if (window.confirm("Voulez vous supprimer ce commentaire ?")) {
                    handleDelete()
                }
            }}
            >
                Supprimer
            </span>
        )}
    </div>
  )
}


