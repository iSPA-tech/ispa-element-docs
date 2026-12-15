'use client'

import React from 'react'
import clsx from 'clsx'
import { CodeTabItemProps } from '@/components/CodeTabs'

const getTabColor = (type: string = 'success') => {
    const colors: any = {
        success: 'text-green-600 border-green-500 dark:text-green-400',
        error: 'text-red-600 border-red-500 dark:text-red-400',
        failed: 'text-yellow-600 border-yellow-500 dark:text-yellow-400',
    }

    return colors[type]
}

type CodeTabContentProps = {
    tabs: CodeTabItemProps[]
}

const CodeTabContent: React.FC<CodeTabContentProps> = ({ tabs }) => {
    const componentId = React.useId().toString().replaceAll(':', '')
    const [activeTab, setActiveTab] = React.useState(0)

    return (
        <>
            <div id={componentId} className="tabs code-tabs xxx">
                <div className="space-x-2 px-4">
                    {tabs.map((tab, index) => (
                        <button
                            type={'button'}
                            key={tab.title}
                            className={clsx(
                                index === activeTab ? 'active' : '',
                                getTabColor(tab.type),
                                'tab-link px-4 text-sm pt-1 pb-0.5 rounded-t'
                            )}
                            data-id={`tab-${componentId}-${index}`}
                            onClick={() => setActiveTab(index)}
                        >
                            {tab.title}
                        </button>
                    ))}
                </div>
                {tabs.map((tab, index) => (
                    <div
                        className={clsx(
                            index === activeTab ? 'block' : 'hidden',
                            'tab-content',
                            `is_${tab.type}`
                        )}
                        key={tab.title}
                        id={`tab-${componentId}-${index}`}
                    >
                        {tab.children}
                    </div>
                ))}
            </div>
        </>
    )
}

export default CodeTabContent
