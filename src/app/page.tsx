import Image from "next/image";
import styles from "./page.module.css";
import TabsBar from "@/components/TabsBar/TabsBar";
import { useSortable } from '@dnd-kit/sortable'
import { SortableContext, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { DndContext, closestCenter, PointerSensor, useSensor } from '@dnd-kit/core'
import { PAGES_URL } from "@/constants/urls";
import { INITIAL_TABS } from "@/constants/INITIAL_TABS";


export default function Home() {
  return (
    <div className={styles.container}>
      Home
    </div>
  );
}
