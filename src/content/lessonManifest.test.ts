import {describe,expect,it} from 'vitest';
import {lessons} from './lessonManifest';

const lessonsWithNoOfficialFormulas=new Set(['fixed-income-01-fixed-income-instrument-features','economics-05-introduction-to-geopolitics','fsa-01-introduction-to-financial-statement-analysis','corporate-issuers-01-organizational-forms-corporate-issuer-features-and-ownership','corporate-issuers-02-investors-and-other-stakeholders','corporate-issuers-03-corporate-governance-conflicts-mechanisms-risks-and-benefits','corporate-issuers-07-business-models','equity-01-equity-instrument-features','equity-02-equity-jurisdictions-classes-and-the-voting-process']);
describe('lesson manifest',()=>{
 it('has fifty-three unique, complete lessons ordered within each topic',()=>{expect(lessons).toHaveLength(53);expect(new Set(lessons.map(x=>x.id)).size).toBe(lessons.length);for(const topicId of new Set(lessons.map(x=>x.topicId))){const topicLessons=lessons.filter(x=>x.topicId===topicId);expect(topicLessons.map(x=>x.order)).toEqual(topicLessons.map((_,index)=>index+1))}for(const lesson of lessons){expect(lesson.filePath.endsWith('.md')).toBe(true);expect((lesson.officialLearningOutcomes??lesson.scopeStatements??[]).length).toBeGreaterThan(0);if(!lessonsWithNoOfficialFormulas.has(lesson.id))expect(lesson.formulaIds.length).toBeGreaterThan(0);else expect(lesson.formulaIds).toEqual([])}});
});
