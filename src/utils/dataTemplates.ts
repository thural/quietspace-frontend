export const getInitPageObject = (pageSize: number, content: Array<any>) => {
    return {
        "content": content,
        "page": {
            "number": 0,
            "size": pageSize,
            "totalElements": 1,
            "totalPages": 1
        }
    }
}

export const getInitInfinitePagesObject = (pageSize: number, content: Array<any>) => {

    const pageObject = getInitPageObject(pageSize, content);

    return {
        "pages": [pageObject],
        "pageParams": [0, pageSize]
    }
}

export const PRIVACY_DESCRIPTION = (
    "When your account is public, your profile and posts can be seen by anyone, When your account is private, only your followers can see your content, including your followers and following lists. Your profile info, like your profile picture and username, is visible to everyone"
);