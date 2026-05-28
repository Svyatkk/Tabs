'use client'
import styels from './styles.module.css'
import Tab from '../Tab/Tab'
import { ITab } from '@/types/tab.interface'
import { useEffect, useState, useRef, useLayoutEffect, useCallback } from 'react'
import { closestCenter, DndContext, DragEndEvent, PointerSensor, useSensor, useSensors, MeasuringStrategy } from '@dnd-kit/core'
import { SortableContext, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import Drawer from '../Drawer/Drawer'
import { ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation'
type Props = {
    initialTabs: ITab[];
}

export default function TabsBar({ initialTabs }: Props) {
    const [tabs, setTabs] = useState<ITab[]>([]);
    const [visibleCount, setVisibleCount] = useState<number | null>(null);
    const [activeDropDown, setActiveDropDown] = useState<boolean | null>(null)

    const path = usePathname()
    const containerRef = useRef<HTMLDivElement>(null);
    const shadowContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const saved = localStorage.getItem('tabs-order');
        if (saved) {
            try {
                const parsedSaved: ITab[] = JSON.parse(saved);
                const freshMap = new Map(initialTabs.map(t => [t.id, t]));
                const merged = parsedSaved
                    .map(savedTab => freshMap.get(savedTab.id))
                    .filter((t): t is ITab => !!t);

                if (merged.length === initialTabs.length) {
                    setTabs(merged);
                    return;
                }
            } catch {
            }
        }
        setTabs(initialTabs);
    }, [initialTabs]);

    const calculateVisibleTabs = useCallback(() => {
        if (!containerRef.current || !shadowContainerRef.current) return;
        if (tabs.length === 0) return;

        const containerWidth = containerRef.current.offsetWidth;
        const shadowTabs = Array.from(shadowContainerRef.current.children) as HTMLElement[];

        let pinnedWidth = 0;
        let totalUnpinnedWidth = 0;

        tabs.forEach((tab, index) => {
            const el = shadowTabs[index];
            if (!el) return;
            const width = el.offsetWidth;
            if (tab.isPinned) {
                pinnedWidth += width;
            } else {
                totalUnpinnedWidth += width;
            }
        });

        if (pinnedWidth + totalUnpinnedWidth <= containerWidth) {
            const unpinnedCount = tabs.filter(t => !t.isPinned).length;
            setVisibleCount(unpinnedCount);
            return;
        }

        const MORE_BUTTON_WIDTH = 50;
        const availableForUnpinned = containerWidth - pinnedWidth - MORE_BUTTON_WIDTH;

        let currentWidth = 0;
        let count = 0;

        for (let i = 0; i < tabs.length; i++) {
            if (!tabs[i].isPinned) {
                const el = shadowTabs[i];
                if (!el) continue;
                const tabWidth = el.offsetWidth;

                if (currentWidth + tabWidth <= availableForUnpinned) {
                    currentWidth += tabWidth;
                    count++;
                } else {
                    break;
                }
            }
        }

        setVisibleCount(count);
    }, [tabs]);



    useLayoutEffect(() => {
        calculateVisibleTabs();
    }, [calculateVisibleTabs]);

    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new ResizeObserver(() => {
            calculateVisibleTabs();
        });
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [calculateVisibleTabs]);

    const sensors = useSensors(useSensor(PointerSensor, {
        activationConstraint: { distance: 5 }
    }));

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setTabs((items) => {
                const oldIndex = items.findIndex((t) => t.id === active.id);
                const newIndex = items.findIndex((t) => t.id === over.id);
                const newOrder = arrayMove(items, oldIndex, newIndex);
                localStorage.setItem('tabs-order', JSON.stringify(newOrder));
                return newOrder;
            });
        }
    };
    const togglePin = useCallback((id: string) => {
        setTabs(prev => {
            const updated = prev.map(tab =>
                tab.id === id ? { ...tab, isPinned: !tab.isPinned } : tab
            );

            const pinned = updated.filter(t => t.isPinned);
            const unpinned = updated.filter(t => !t.isPinned);
            const reordered = [...pinned, ...unpinned];

            localStorage.setItem('tabs-order', JSON.stringify(reordered));
            return reordered;
        });
    }, []);
    const pinnedTabs = tabs.filter(t => t.isPinned);
    const unpinnedTabs = tabs.filter(t => !t.isPinned);

    const visibleUnpinned = visibleCount !== null ? unpinnedTabs.slice(0, visibleCount) : unpinnedTabs;
    const overflowUnpinned = visibleCount !== null ? unpinnedTabs.slice(visibleCount) : [];

    const visibleItems = [...pinnedTabs, ...visibleUnpinned];
    const activeIndex = visibleItems.findIndex(t => t.url === path)

    return (
        <div ref={containerRef} className={styels.tabsContainter}>

            <div
                ref={shadowContainerRef}
                className={styels.shadowContainer}
            >
                {tabs.map((tab) => (
                    <div key={tab.id} className={styels.shadowTabWrapper}>
                        <div className={styels.shadowTab}>
                            {tab.title}
                        </div>
                    </div>
                ))}
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
            >
                <SortableContext items={visibleItems} strategy={horizontalListSortingStrategy}>
                    <div className={styels.tabsList}>
                        {pinnedTabs.map((tab, index) => (
                            <Tab
                                active={tab.url === path}
                                isBeforeActive={index === activeIndex - 1}
                                isAfterActive={index === activeIndex + 1}
                                onTogglePin={togglePin}
                                key={tab.id}
                                tab={tab}
                            />
                        ))}
                        {visibleUnpinned.map((tab, index) => {
                            const realIndex = pinnedTabs.length + index
                            return (
                                <Tab
                                    active={tab.url === path}
                                    isBeforeActive={realIndex === activeIndex - 1}
                                    isAfterActive={realIndex === activeIndex + 1}
                                    onTogglePin={togglePin}
                                    key={tab.id}
                                    tab={tab}
                                />
                            )
                        })}
                        {overflowUnpinned.length > 0 && (
                            <div className={styels.DropdownContainer}>
                                <div
                                    onClick={() => setActiveDropDown(prev => !prev)}
                                    className={styels.arrowBtn}
                                >
                                    <ChevronDown
                                        className={`${styels.icon} ${activeDropDown ? styels.rotated : ''}`}
                                    />
                                </div>

                                <Drawer active={activeDropDown} tabs={overflowUnpinned} />
                            </div>
                        )}
                    </div>
                </SortableContext>
            </DndContext>
        </div>
    )
}