export interface ICategories{
    id: String;
    name: String;
}

export let categories: ICategories[] = [
    {id: '1', name: 'LABORALES'},
    {id: '2', name: 'ACADEMICAS'},
    {id: '3', name: 'HOGAR'},
]

export interface ITasks{
    id: String;
    description: String;
    status: String;
    priority: String;
    createDate: Date;
    finalDate: Date;
    categoryId: String;
}

export let tasks: ITasks[] = [
    {id: '1', description: 'PRESENTAR INFORME DE VENTAS', status: 'PENDIENTE', priority: 'MEDIA', createDate: new Date('2025-11-08'), finalDate: new Date('2025-11-09'), categoryId: '1'},
]