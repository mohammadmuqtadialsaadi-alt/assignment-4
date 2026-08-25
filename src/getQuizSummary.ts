type QuizSummary = {
    total: number;
    average: number;
}

const getQuizSummary = (scores: number[]): QuizSummary => {

    if(scores.length === 0) {
        return { total: 0, average: 0 };
    };



    const total: number = scores.reduce((sum, score) => sum  + score, 0);

    const average: number = total / scores.length;

    return { total, average };

};