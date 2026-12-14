
interface ArticleProps {
  _id: string;
  name: string;
  typeArticle: string;
  groupe: string;
  price: number;
  picture: string;
  likers: number;
  dislikers: number;
}

export const ArticleCard = ({articleProps}: {articleProps: ArticleProps}) => {
  return (
    <div key={articleProps._id} className="flex flex-col">
      <div> { articleProps._id ? (
        <>
          <img src={articleProps.picture}/>
          <h3>{articleProps.name}</h3>
          <h3>{articleProps.typeArticle}</h3>
          <h3>{articleProps.groupe}</h3>
          <h3>{articleProps.price}</h3>

          <div>
            <span>{articleProps.likers}</span>
            <span>{articleProps.dislikers}</span>
          </div>
          
        </>
      ) : ""
      }  
      </div>
    </div>
  )
}

