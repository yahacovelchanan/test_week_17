import fs from 'fs/promises'
import csv from 'async-csv'




export async function getFiftyRows(req,res){
    try{
        const dataCsv=[]
        const data =await fs.readFile('../db/terrorData.csv', "utf8");
        const fifty_rows=await csv.parse(data)
        for(let i=0;i<50;i++){
        dataCsv.push(fifty_rows[i])
    }return res.json(dataCsv)
        }catch (err){
            res.json(err)
        }
}

export async function addScores(req,res){
            try{
            const data=await fs.readFile('../db/scores.json', "utf8");
            const scores=await JSON.parse(data) 
            const {score}=req.body
            const new_score={
                score,
                createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
            }
            scores.push(new_score)
            await fs.writeFile("../db/scores.json",JSON.stringify(scores));
            res.json(new_score)
        }catch (err){
            res.json(err)
        }
    }

 

        


