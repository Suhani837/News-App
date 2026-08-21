import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";

export function News({
  country = "us",
  pageSize = 6,
  category = "general",
  apiKey,
  setProgress,
}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const getNews = useCallback(
    async (pageNumber, append = false) => {
      setProgress(10);
      setLoading(true);

      const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${pageNumber}&pageSize=${pageSize}`;
      const response = await fetch(url);
      setProgress(30);
      const data = await response.json();
      setProgress(70);

      setArticles((currentArticles) =>
        append ? currentArticles.concat(data.articles) : data.articles,
      );
      setTotalResults(data.totalResults);
      setPage(pageNumber);
      setLoading(false);
      setProgress(100);
    },
    [apiKey, category, country, pageSize, setProgress],
  );

  useEffect(() => {
    document.title = `${category} - NewsToday`;
    getNews(1);
  }, [category, getNews]);

  const fetchMoreData = useCallback(() => {
    getNews(page + 1, true);
  }, [getNews, page]);

  return (
    <>
      <h1 className="text-center">NewsToday - Top {category} Headlines</h1>
      {loading && <Spinner />}
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={
                    element.description ? element.description.slice(0, 88) : ""
                  }
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
}

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
  setProgress: PropTypes.func.isRequired,
};

export default News;
