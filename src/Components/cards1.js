import React from "react";
import { Carousel, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { GoStarFill } from "react-icons/go";

export default function DoubleCarouselCard() {
  return (
    <div className="mainBodyCards">

      {/* <div> */}
        <div  className="bodyCards">
          <p className="cardsHead">FEATURED PRODUCTS</p>
          <Carousel indicators={false}>
            <Carousel.Item>
              <div className="cardImageWrapper">
                <img className="mainImage" src="./images/product-4.jpg" alt="Product 1" />
                <img className="hoverImage" src="./images/product-19.jpeg" alt="Hover 1" />
              </div>
              <Card.Body className="text-center">
                <Card.Title className="title">CATEGORY</Card.Title>
                <Card.Text className="text1">Red Men Shoes</Card.Text>
                <div className="stars">
                  <GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill />
                </div>
                <div className="lastpriceTxt">
                  <Card.Text style={{ textDecoration: "line-through", color: "gray" }}>$59.00</Card.Text>
                  <Card.Text>$49.00</Card.Text>
                </div>
              </Card.Body>
            </Carousel.Item>
          </Carousel>
        </div>
      {/* </div> */}


{/* 2card */}

       {/* <div > */}
        <div className="bodyCards">
          <p className="cardsHead">FEATURED PRODUCTS</p>
          <Carousel indicators={false}>
            <Carousel.Item>
              <div className="cardImageWrapper">
                <img className="mainImage" src="./images/product-15.jpg" alt="Product 1" />
                <img className="hoverImage" src="./images/product-19.jpeg" alt="Hover 1" />
              </div>
              <Card.Body className="text-center">
                <Card.Title className="title">CATEGORY</Card.Title>
                <Card.Text className="text1">Gray Men Cap</Card.Text>
                <div className="stars">
                  <GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill />
                </div>
                <div className="lastpriceTxt">
                  <Card.Text style={{ textDecoration: "line-through", color: "gray" }}>$59.00</Card.Text>
                  <Card.Text>$49.00</Card.Text>
                </div>
              </Card.Body>
            </Carousel.Item>
          </Carousel>
        </div>
      {/* </div> */}

{/* 3 card */}


        {/* <div> */}
        <div className="bodyCards">
          <p className="cardsHead">FEATURED PRODUCTS</p>
          <Carousel indicators={false}>
            <Carousel.Item>
              <div className="cardImageWrapper">
                <img className="mainImage" src="./images/product-16.jpg" alt="Product 1" />
                <img className="hoverImage" src="./images/product-1.jpg" alt="Hover 1" />
              </div>
              <Card.Body className="text-center">
                <Card.Title className="title">CATEGORY</Card.Title>
                <Card.Text className="text1">Black Men belt</Card.Text>
                <div className="stars">
                  <GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill />
                </div>
                <div className="lastpriceTxt">
                  <Card.Text style={{ textDecoration: "line-through", color: "gray" }}>$59.00</Card.Text>
                  <Card.Text>$49.00</Card.Text>
                </div>
              </Card.Body>
            </Carousel.Item>
          </Carousel>
        </div>
      {/* </div> */}

    </div>
  );
}
