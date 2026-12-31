import { useSelector} from "react-redux";


interface RootState {
  cartReducer: ArticleOnCart[];
}

interface ArticleOnCart {
  _id: string;
  picture: string;
  name: string;
  typeArticle: string;
  groupe: string;
  price: string;
  totalPrice: string;
}
export const Cart = () => {
    const cartData = useSelector((state: RootState) => state.cartReducer)

    return (
        <div>
            <div>
              {cartData.map((article:ArticleOnCart) => (
                <div key={article._id}>
                    <h2>{article.name}</h2>
                    <img src={article.picture} alt={article.name} />
                    <h3>{article.typeArticle}</h3>
                    <h3>{article.groupe}</h3>
                    <h3>{article.price}</h3>
                </div>
             ))}
          </div>
  
          <div>
              <span>{cartData.reduce((total, article) => total + parseFloat(article.totalPrice), 0).toFixed(2)}</span>
          </div>
          
        </div>
    )
}
  

