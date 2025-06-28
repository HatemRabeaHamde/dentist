import React from 'react';
import { Card } from 'react-bootstrap';

export default function InformationCard({ imgphoto, title }) {
  return (
    <Card className="shadow-sm border-0 overflow-hidden">
      <Card.Img variant="top" src={imgphoto} style={{ width: '100%', height: 'auto' }} />
      <Card.ImgOverlay className="d-flex align-items-end bg-dark bg-opacity-50" style={{ opacity: 0, transition: 'opacity 0.3s' }}>
        <Card.Text className="text-white">{title}</Card.Text>
      </Card.ImgOverlay>
    </Card>
  );
}