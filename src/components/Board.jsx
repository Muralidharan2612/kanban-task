import { useEffect, useState } from "react";
import { Card, Col, Row } from "reactstrap";
import TaskCard from "./TaskCard";

const Board = ({ refresh, handleChange }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!!refresh) {
      const data = localStorage.getItem("data")
        ? JSON.parse(localStorage.getItem("data"))
        : [];
      setData(data);
      handleChange(false);
    }
  }, [refresh]);

  useEffect(() => {
    const data = localStorage.getItem("data")
      ? JSON.parse(localStorage.getItem("data"))
      : [];
    setData(data);
  }, []);

  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text", e.target.id);
  };

  const handleStatusUpdate = (id, value) => {
    const datas = [...data];
    const selectedDataIndex = data.findIndex((item) => item.id === id);

    datas[selectedDataIndex].status = value;
    setData(datas);
    localStorage.setItem("data", JSON.stringify(datas));
  };

  const handleDrop = (ev, value) => {
    ev.preventDefault();
    const id = ev.dataTransfer.getData("text");
    const dataIndex = data.findIndex((item) => item.id === id);
    if (!!id && dataIndex > -1) {
      const datas = [...data];
      datas[dataIndex].status = value;
      setData(datas);
      localStorage.setItem("data", JSON.stringify(datas));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <Row className="mx-2">
        <Col>
          <Card>
            <h5 className="mx-2 font-weight-bold p-2">Todo</h5>
            <div
              onDrop={(e) => handleDrop(e, "Todo")}
              onDragOver={handleDragOver}
              style={{ minHeight: 70, backgroundColor: "#0000" }}
            >
              {data.map((item) => (
                <div key={item.id}>
                  {item.status === "Todo" && (
                    <TaskCard
                      item={item}
                      onChange={handleStatusUpdate}
                      dragStart={handleDragStart}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col>
          <Card>
            <h5 className="mx-2 font-weight-bold p-2">Inprogress</h5>
            <div
              onDrop={(e) => handleDrop(e, "In-Progress")}
              onDragOver={handleDragOver}
              style={{ minHeight: 70, backgroundColor: "#0000" }}
            >
              {data.map((item) => (
                <div key={item.id}>
                  {item.status === "In-Progress" && (
                    <TaskCard
                      item={item}
                      onChange={handleStatusUpdate}
                      dragStart={handleDragStart}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col>
          <Card>
            <h5 className="mx-2 font-weight-bold p-2">Review</h5>
            <div
              onDrop={(e) => handleDrop(e, "Review")}
              onDragOver={handleDragOver}
              style={{ minHeight: 70,  backgroundColor: '#0000' }}
            >
              {data.map((item) => (
                <div key={item.id}>
                  {item.status === "Review" && (
                    <TaskCard
                      item={item}
                      onChange={handleStatusUpdate}
                      dragStart={handleDragStart}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col>
          <Card>
            <h5 className="mx-2 font-weight-bold p-2">Done</h5>
            <div
              onDrop={(e) => handleDrop(e, "Done")}
              onDragOver={handleDragOver}
              style={{ minHeight: 70 ,  backgroundColor: '#0000'}}
            >
              {data.map((item) => (
                <div key={item.id}>
                  {item.status === "Done" && (
                    <TaskCard
                      item={item}
                      onChange={handleStatusUpdate}
                      dragStart={handleDragStart}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Board;
