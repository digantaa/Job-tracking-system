import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { updateApplication } from "../api";

const STAGES = ["Applied", "Interview", "Offer", "Rejected"];

function Column({ stage, children }) {
  return (
    <div className="flex-1 min-w-[220px] bg-white dark:bg-gray-900 rounded-2xl border p-3">
      <div className="font-semibold mb-2">{stage}</div>
      <div className="space-y-2 min-h-[120px]">{children}</div>
    </div>
  );
}

function Card({ item }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item._id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800"
    >
      <div className="font-medium">{item.name}</div>
      <div className="text-sm opacity-75">
        {item.role} • {item.experienceYears} yrs
      </div>
      {item.resumeUrl && (
        <a href={item.resumeUrl} target="_blank" className="text-sm underline">
          Resume
        </a>
      )}
    </div>
  );
}

export default function KanbanBoard({ items, onChanged }) {
  const sensors = useSensors(useSensor(PointerSensor));
  const byStage = Object.fromEntries(
    STAGES.map((s) => [s, items.filter((i) => i.status === s)])
  );

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over) return;
    const item = items.find((i) => i._id === active.id);
    const newStage = over.id;
    if (item && item.status !== newStage && STAGES.includes(newStage)) {
      await updateApplication(item._id, { status: newStage });
      onChanged();
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {STAGES.map((stage) => (
          <div key={stage} id={stage}>
            <Column stage={stage}>
              <SortableContext
                items={byStage[stage].map((i) => i._id)}
                strategy={verticalListSortingStrategy}
              >
                {byStage[stage].map((item) => (
                  <Card key={item._id} item={item} />
                ))}
              </SortableContext>
            </Column>
          </div>
        ))}
      </div>
    </DndContext>
  );
}
