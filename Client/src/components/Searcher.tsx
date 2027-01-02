import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getAllArticles } from "../redux/actions/article.actions"
import { ArticleCard } from "./ArticleCard"
import { isEmpty } from "../Utils"

interface Article {
  _id: string,
  name: string,
  typeArticle: string,
  groupe: string,
  price: number,
  picture: string,
  likers: number,
  dislikers: number
}

interface RootState {
  allArticleReducer: Article;
}

export const Searcher = () => {

    type appDispatch = () => any
    const [search, setSearch] = useState("")
    const [filteredArticles, setFilteredArticles] = useState<Article[]>([])
    const articles = useSelector((state: RootState) => state.allArticleReducer)
    const useAppDispatch = () => useDispatch<appDispatch>()
    const dispatch = useAppDispatch()

    useEffect(()=> {
        getAllArticles( dispatch)
    }, [dispatch, search])

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearch(value)

        const filtered = articles.filter((article: Article)=> article.name.toLowerCase()
        .includes(search.toLowerCase()) 
        || article.groupe.toLowerCase().includes(search.toLowerCase())
        || article.typeArticle.toLowerCase().includes(search.toLowerCase()))

        setFilteredArticles(filtered)
    }
  return (
    <div className='flex justify-center'>
      <form action='' className='border-2 rounded-sm my-4 max-w-[100%] border-black'>
        <input className='text-center' type="text" placeholder="Article/type/groupe"
        onChange={handleSearchChange} value={search}/>
      </form>

      <div>
        {!isEmpty(articles) && search !== "" &&
          filteredArticles.map((article) => (
            <ArticleCard
              articleProps={article}
              key={article._id}
            />
          ))
        }
      </div>
    </div>
  )
}
