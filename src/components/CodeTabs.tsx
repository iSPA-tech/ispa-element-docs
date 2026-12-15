import React from 'react'
import CodeTabContent from '@/components/CodeTabContents'

export type CodeTabItemProps = {
    title: string
    type?: string
    children: React.ReactNode
}

const CodeTabs: React.FC<any> = ({ children, title }) => {
    const tabs: CodeTabItemProps[] = []
    const others: any[] = []

    //  Check if children is an array, map it to get all the children
    if (Array.isArray(children)) {
        children.map((child: any) => {
            if (child.type === CodeTabItem) {
                tabs.push(child.props)
            } else {
                others.push(child)
            }
        })
    } else {
        if (children.type === CodeTabItem) {
            tabs.push(children.props)
        } else {
            others.push(children)
        }
    }

    return (
        <>
            <div className="block rounded-t-xl border dark:border-slate-700 dark:bg-slate-800/60">
                {title && <h4 className={'mt-0 text-sm tracking-wide px-4 pt-3 pb-1'}>{title}</h4>}
                {others.map((other, index) => (
                    <div key={index}>{other}</div>
                ))}

                <CodeTabContent tabs={tabs} />
            </div>
        </>
    )
}

const CodeTabItem: React.FC<CodeTabItemProps> = ({ children, title }) => {
    return <>{children}</>
}

export { CodeTabs, CodeTabItem }
export default CodeTabs
