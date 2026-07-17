import fs from "node:fs/promises";
import path from "node:path";
import config from "./config.json" with { type:"json" };
import { exec } from "node:child_process";

export class PseudoMethods {
	// duration = 5_000;
	// intervalMs = 1_000;
	// totalCount = this.duration / this.intervalMs;
	// currCount = 0;
	// async timerMimic(value:any){
	// 	let percentage;
	// 	let timer = setInterval(() => {
	// 		this.currCount++;
	//
	// 		percentage = Math.floor((this.currCount / this.totalCount) * 100);
	// 		console.log(`${percentage}%`);
	//
	// 		if(this.currCount >= this.totalCount){
	// 			clearInterval(timer);
	// 		}
	// 	},this.intervalMs)
	// 	return value;
	// }

	 async validateHome(){
		if(config.HOME === ""){
			console.log(`HOME has yet to be set. Run "temp SET" in order to set a HOME directory!`)
			return false;
		}
		return config.HOME;
	}
	 async validate(dir:any){
		try{
			const stats = await fs.stat(dir);
			if(!stats.isDirectory()){
				console.error("Failed to provide a valid HOME directory. Please make sure that the directory you'd like to set to HOME is a valid directory.")	
				return false;
			}
			return true;
		}catch(err:any){
			console.error(err.message)
		}
	}	
	async process(type:string, parent:string){
		switch(type){
			case "JS":
				exec("npm init -y", { cwd: `${parent}` }, (error, stdout, stderr) => {
					if(error){
						console.error(error);
						return;
					}else if(stderr){
						console.error(stderr);
						return;
					}else{	
						console.log(stdout)
					}
				})
			break;
			default:
				null;
			break;
		}
	}
};


class Methods extends PseudoMethods{
	private REST = ["auth","middleware","controllers","routes","utils"];

	async setDir(dir:string){
		if(!dir || dir.length === 0){ 
			console.error("Failed to provide a target. Please specifiy where you'd like to set your main directory!")
			return;	
		}

		const validDir = await this.validate(dir).catch(err => console.error(err));
		if(!validDir) return;
		await fs.writeFile("../template/config.json", JSON.stringify({ HOME:dir })).catch(err => console.error(err));
		console.log(`Your HOME was set to ${dir}`)
		return dir;
	};

	async viewHome(){
		const HOME = await this.validateHome();
		if(!HOME){
			console.log("A HOME directory has yet to be set");
		}
		console.log(`${HOME}`)
		return HOME;
	};


	async createRest(name="project", type:string){
		let parent;
		let success = false;
		const HOME = await this.validateHome();
		if(!HOME) return;
		if(name.length === 0 || name === "project") name = "project";	
		try{
			const target = this.REST.map(async subDirs => {
				parent =  path.join(HOME, name, subDirs, "server.ts");
				success = true;
				return await fs.mkdir(parent, { recursive:true });
			})
			return{ 
				target, 
				success
			};
		}catch(err){
			console.error(err)
		}finally{
			this.process(type, parent as any)
		}
	}
}


export default new Methods;
