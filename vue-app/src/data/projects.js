import db from './db.json';

export const projects = db.projects.map(project => ({
    id: project.id,
    title: project.title,
    category: project.category,

    goalAmount: project.goal,
    currentAmount: project.collected,
    backersCount: project.investors,

    isCompleted: project.collected >= project.goal,

    description: project.details?.description || '',

    imageUrl: project.details?.image
        ? '/' + project.details.image.replace(/^\/+/, '')
        : '',

    imageAlt: project.details?.imageAlt || ''
}));