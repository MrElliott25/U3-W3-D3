import { Col, Container, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Favourites = () => {
  const favouriteCompanies = useSelector((currentState) => {
    return currentState.favourites.companies;
  });
  return (
    <Container>
      <Row>
        <h1>Your Favourite Companies:</h1>
        {favouriteCompanies.map((company) => {
          return (
            <Col xs={10} key={company._id}>
              <Row className="justify-content-between">
                <Col xs={6}>
                  Name: <Link to={`/${company.company_name}`}>{company.company_name}</Link>
                </Col>
                <Col xs={4}>Id: {company._id}</Col>
              </Row>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Favourites;
