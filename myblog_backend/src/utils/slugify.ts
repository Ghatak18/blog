export function slugify(text: string): string{
    return text
        .toString()
        .toLocaleLowerCase()
        .trim()
        .replace(/\s+/g, '-')        // Replace spaces with hyphens
        .replace(/[^\w\-]+/g, '')    // Remove all non-word characters
        .replace(/\-\-+/g, '-')      // Replace multiple hyphens with single
        .replace(/^-+/, '')          // Trim hyphens from start
        .replace(/-+$/, '');
}

export function generateUniqueSlug(baseSlug:string,existingSlugs: string[]): string{
    let slug = baseSlug;
    let counter = 2;

    while(existingSlugs.includes(slug)){
        slug = `${baseSlug}-${counter}`;
        counter++;
    }

    return slug;
}