import React, { useState } from "react";
import {
  Button,
  Col,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
} from "reactstrap";

const AddTaskModal = ({ isOpen, onClose }) => {
  const [state, setState] = useState({
    title: "",
    description: "",
    assignee: "",
    status: "Todo",
    startDate: "",
    endDate: "",
  });

  const handleChange = (fieldName, fieldValue) => {
    setState((prev) => ({ ...prev, [fieldName]: fieldValue }));
  };

  const handleSave = () => {
    const { title, description, assignee, status, startDate, endDate } = state;
    const data = localStorage.getItem("data")
      ? JSON.parse(localStorage.getItem("data"))
      : [];
    console.log(data);

    data.push({
      id: `${title}-${description}`,
      title,
      assignee,
      description,
      status,
      startDate,
      endDate,
    });

    localStorage.setItem("data", JSON.stringify(data));
    onClose();
  };

  return (
    <Modal isOpen={isOpen}>
      <ModalHeader>Add Task</ModalHeader>
      <ModalBody>
        <Row className="my-2">
          <Col>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              type="text"
              bsSize="sm"
              value={state.title}
              onChange={(e) => {
                handleChange("title", e.target.value);
              }}
            />
          </Col>
        </Row>
        <Row className="my-2">
          <Col>
            <Label htmlFor="assignee">Assignee</Label>
            <Input
              id="assignee"
              type="text"
              bsSize="sm"
              value={state.assignee}
              onChange={(e) => {
                handleChange("assignee", e.target.value);
              }}
            />
          </Col>
        </Row>
        <Row className="my-2">
          <Col>
            <Label htmlFor="status">Status</Label>
            <Input
              id="status"
              type="select"
              bsSize="sm"
              value={state.status}
              onChange={(e) => {
                handleChange("status", e.target.value);
              }}
            >
              <option value={"Todo"}>Todo</option>
              <option value={"In-Progress"}>In-Progress</option>
              <option value={"Review"}>Review</option>
              <option value={"Done"}>Done</option>
            </Input>
          </Col>
        </Row>
        <Row className="my-2">
          <Col>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              bsSize="sm"
              value={state.startDate}
              onChange={(e) => {
                handleChange("startDate", e.target.value);
              }}
            />
          </Col>
          <Col>
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              bsSize="sm"
              value={state.endDate}
              onChange={(e) => {
                handleChange("endDate", e.target.value);
              }}
            />
          </Col>
        </Row>
        <Row className="my-2">
          <Col>
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              type="textarea"
              bsSize="sm"
              value={state.description}
              onChange={(e) => {
                handleChange("description", e.target.value);
              }}
            />
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <Row className="justify-content-end">
          <Col>
            <Button color="secondary" onClick={onClose} className="mx-2">
              Cancel{" "}
            </Button>
            <Button color="primary" onClick={handleSave}>
              Save{" "}
            </Button>
          </Col>
        </Row>
      </ModalFooter>
    </Modal>
  );
};

export default AddTaskModal;
