import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import AddTaskModal from "./components/AddTaskModal";
import Board from "./components/Board";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);

  const handleModalToggle = () => {
    setIsOpen(!isOpen);
    setIsRefresh(true);
  };

  const handleChangeRefresh = () => {
    setIsRefresh(!isRefresh);
  };

  return (
    <>
      <h2 className="text-center py-3">Kanban Task</h2>
      <div className="d-flex justify-content-end">
        <button
          type="button"
          className="btn btn-primary m-3"
          onClick={handleModalToggle}
        >
          Add Task
        </button>
        {isOpen && <AddTaskModal isOpen onClose={handleModalToggle} />}
      </div>
      <Board refresh={isRefresh} handleChange={handleChangeRefresh} />
    </>
  );
}

export default App;
