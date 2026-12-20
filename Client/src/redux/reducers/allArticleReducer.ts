import {GET_ALL_ARTICLES} from "../actions/article.actions"

const initialState = {}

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

type ArticleAction =
  | { type: typeof GET_ALL_ARTICLES; payload: Article[] }

export const allArticleReducer = (state = initialState, action: ArticleAction) => {
    switch(action.type) {
        case GET_ALL_ARTICLES:
            return action.payload
        default:
            return state
    }
}