import { Card, CardBody, Col, Input, Row } from "reactstrap";


const TaskCard = ({ item, dragStart, onChange }) => {
  const handleStatusUpdate = (id, value) => {
    onChange(id, value);
  };

  return (
    <Card id={item.id} className="m-2" draggable={true} onDragStart={dragStart}>
      <CardBody>

        <Row className="font-weight-bold">
          <div>
            <span className="font-weight-bold">{item.title}</span> -{" "}
            {item.description}
        <i className="fas fa-clock"></i>
          </div>
        </Row>
        <Row className="justify-content-end my-2">
          <Col md="6">
            <Input
              type="select"
              value={item.status}
              bsSize={"sm"}
              onChange={(e) => {
                handleStatusUpdate(item.id, e.target.value);
              }}
            >
              <option value={"Todo"}>Todo</option>
              <option value={"In-Progress"}>In-Progress</option>
              <option value={"Review"}>Review</option>
              <option value={"Done"}>Done</option>
            </Input>
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default TaskCard;
