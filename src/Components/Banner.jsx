import Carousel from 'react-bootstrap/Carousel';
import pizza1 from '../assets/pizza1.jpg';
import pizza2 from '../assets/pizza2.jpg';
import pizza3 from '../assets/pizza3.jpg';

function UncontrolledExample() {
  return (
    <Carousel>
      <Carousel.Item>
        {/* SỬA: Thay 'pizza1' thành {pizza1} và thêm class để ảnh full width */}
        <img className="d-block w-100" src={pizza1} alt="First Slide" style={{ height: '450px', objectFit: 'cover' }} />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        {/* SỬA: Thay 'pizza2' thành {pizza2} */}
        <img className="d-block w-100" src={pizza2} alt="Second Slide" style={{ height: '450px', objectFit: 'cover' }} />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        {/* SỬA: Thay 'pizza3' thành {pizza3} */}
        <img className="d-block w-100" src={pizza3} alt="Third Slide" style={{ height: '450px', objectFit: 'cover' }} />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default UncontrolledExample;