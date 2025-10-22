import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import {
  getApplications,
  updateApplicationStatus,
} from "../utils/applicationStorage";

const STATUS = ["en attente", "entretien", "accepté", "refusé"];

export default function DashboardKanban() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    setApps(getApplications());
  }, []);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;

    const newStatus = destination.droppableId;
    updateApplicationStatus(draggableId, newStatus);
    setApps(getApplications());
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord – Vue Kanban</h1>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STATUS.map((status) => (
            <Droppable key={status} droppableId={status}>
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="bg-gray-50 rounded-xl p-3 min-h-[60vh]"
                >
                  <h2 className="font-semibold text-gray-700 mb-3 capitalize">
                    {status}
                  </h2>
                  {apps
                    .filter((a) => a.status === status)
                    .map((a, index) => (
                      <Draggable key={a.id} draggableId={a.id} index={index}>
                        {(provided) => (
                          <div
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            ref={provided.innerRef}
                            className="card mb-2"
                          >
                            <p className="font-medium">{a.name}</p>
                            <p className="text-sm text-gray-600">
                              {a.jobTitle}
                            </p>
                            <span className="text-xs text-gray-500">
                              {a.email}
                            </span>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
