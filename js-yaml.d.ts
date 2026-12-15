declare module 'js-yaml' {
    export function load(input: string): any

    const yaml: {
        load: typeof load
    }

    export default yaml
}
