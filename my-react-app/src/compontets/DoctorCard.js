import React from 'react';
import { Card } from 'react-bootstrap';
import '../style/card.css';

const DoctorCard = ({ img, name, specialty, bio }) => {
  return (
    <div className="doctor-card">
      <div className="card-inner">
        <div className="card-front">
          <Card.Img variant="top" src={img} className="doctor-image" />
          <Card.Body className="text-center">
            <Card.Title className="doctor-name">{name}</Card.Title>
            <Card.Text className="doctor-specialty">{specialty}</Card.Text>
          </Card.Body>
        </div>
        <div className="card-back">
          <div className="doctor-info">
            <h4 className="doctor-name">{name}</h4>
            <p className="doctor-specialty">{specialty}</p>
            <p className="doctor-bio">{bio}</p>
            <button className="appointment-btn">احجز موعد</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;