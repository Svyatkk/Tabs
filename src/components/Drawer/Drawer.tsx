'use client'
import styles from './styles.module.css'
import Tab from '../Tab/Tab'
import { ITab } from '@/types/tab.interface'

type Props = {
    tabs: ITab[]
    active?: boolean | null
}

export default function Drawer({ tabs, active }: Props) {
    return (
        <div className={`${styles.drawer} ${active ? styles.active : ''}`}>
            {tabs?.map((tab, index) => (
                <div
                    key={tab.id}
                    className={`
                        ${styles.tabWrapper}
                        ${index === 0 ? styles.first : ''}
                        ${index === tabs.length - 1 ? styles.last : ''}
                    `}
                >
                    <Tab tab={tab} variant="drawer" />
                </div>
            ))}
        </div>
    )
}