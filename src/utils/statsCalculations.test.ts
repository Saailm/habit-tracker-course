import {describe,it,expect} from 'vitest';
import {habitsReducer} from '../reducers/habitsReducer';
import {calculateAllStats} from './statsCalculations';
import type {Habit} from '../types/habits';
const sample:Habit[]=[{id:1,name:'Read',progress:100},{id:2,name:'Learn',progress:20}];
describe('habitsReducer',()=>{it('adds server identity',()=>{expect(habitsReducer(sample,{type:'ADD_HABIT',habit:{id:9,name:'New',progress:0}})[2].id).toBe(9)});it('clamps progress and is immutable',()=>{expect(habitsReducer(sample,{type:'UPDATE_HABIT',id:2,progress:120})[1].progress).toBe(100);expect(sample[1].progress).toBe(20)});it('edits and deletes',()=>{expect(habitsReducer(sample,{type:'EDIT_HABIT_NAME',id:1,name:'Changed'})[0]).toEqual({id:1,name:'Changed',progress:100});expect(habitsReducer(sample,{type:'DELETE_HABIT',id:2})).toHaveLength(1)})});
describe('statistics',()=>{it('calculates average, completed, best, streak',()=>{expect(calculateAllStats(sample)).toEqual({totalProgress:60,completedToday:1,bestHabit:sample[0],totalHabits:2,streak:5})});it('handles empty list',()=>{expect(calculateAllStats([])).toEqual({totalProgress:0,completedToday:0,bestHabit:null,totalHabits:0,streak:0})})});
