import React, { Component } from "react";

export class NewsItem extends Component {
  render() {
    let { title, description, imageUrl, newsUrl, author, date, source } =
      this.props;
    return (
      <div className="my-3">
        <div className="card">
          <div>
            <spa
              style={{
                display: "flex",
                justifyContent: "flex-end",
                right: "0",
                position: "absolute"
              }}
              className="badge rounded-pill bg-danger"
            >
              {source}
            </spa>
          </div>
          <img
            src={
              imageUrl
                ? imageUrl
                : "https:image.cnbcfm.com/api/v1/image/108213027-1760627921657-gettyimages-2240984013-WALLER_FED.jpeg?v=1765978522&w=1920&h=1080"
            }
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-body-secondary">
                By {!author ? "Unknown" : author} on {date}
              </small>
            </p>

            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-primary bg-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
