'use client'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import styles from './styles.module.css'
import { ITab } from '@/types/tab.interface'
import { useRouter } from 'next/navigation'
import { ICON_MAP } from '@/constants/iconMap'
import { useState, useEffect, useRef } from 'react'
import { Pin, PinOff } from 'lucide-react'

type Props = {
    tab: ITab;
    active?: boolean;
    onTogglePin?: (id: string) => void;
    variant?: 'bar' | 'drawer';
    isBeforeActive?: boolean,
    isAfterActive?: boolean,

}

export default function Tab({ tab, active, onTogglePin, variant = 'bar', isBeforeActive, isAfterActive }: Props) {
    const router = useRouter();
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
    const [showTooltip, setShowTooltip] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const Icon = tab.iconName ? ICON_MAP[tab.iconName] : null;

    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: tab.id,
        disabled: variant === 'drawer',
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition: isDragging ? 'none' : transition,
        zIndex: isDragging ? 999 : 'auto',
    };

    const handleClick = (e: React.MouseEvent) => {
        if (e.defaultPrevented) return;
        router.push(tab.url);
    };

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY });
    };

    useEffect(() => {
        if (!contextMenu) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setContextMenu(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [contextMenu]);

    const handlePin = () => {
        if (onTogglePin) onTogglePin(tab.id);
        setContextMenu(null);
    };

    const isDrawer = variant === 'drawer';
    const isPinnedBar = !isDrawer && tab.isPinned;

    return (
        <>
            <div
                ref={setNodeRef}
                style={style}
                {...attributes}
                {...listeners}
                onClick={handleClick}
                onContextMenu={handleContextMenu}
                onMouseEnter={() => isPinnedBar && setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                className={`
                    ${styles.tab}
                    ${isDrawer ? styles.drawerTab : styles.tabLink}
                    ${active ? styles.current : ''}
                    ${isBeforeActive ? styles.beforeActive : ''}
                    ${isAfterActive ? styles.afterActive : ''}
                    ${!isDrawer && tab.isPinned ? styles.pinned : ''}
                `}
            >
                {Icon && (
                    <Icon
                        size={14}
                        className={styles.icon}
                        style={{ marginRight: isPinnedBar ? 0 : 6 }}
                    />
                )}
                <span className={`${styles.title} ${isPinnedBar ? styles.hide : ''}`}>
                    {tab.title}
                </span>

                {isPinnedBar && (
                    <div className={`${styles.tooltip} ${showTooltip ? styles.tooltipVisible : ''}`}>
                        {tab.title}
                    </div>
                )}
            </div>

            {contextMenu && (
                <div
                    ref={menuRef}
                    className={styles.contextMenu}
                    style={{ top: contextMenu.y, left: contextMenu.x }}
                >
                    <button onClick={handlePin} className={styles.contextMenuItem}>
                        {tab.isPinned
                            ? <><PinOff size={14} /> Відкріпити таб</>
                            : <><Pin size={14} /> Закріпити таб</>
                        }
                    </button>
                </div>
            )}
        </>
    );
}