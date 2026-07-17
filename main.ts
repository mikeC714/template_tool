#!/usr/bin/env node

import readline from "node:readline/promises";
import Methods from "./methods.ts";
import { PseudoMethods } from "./methods.ts";	
import { stdin, stdout, argv } from "node:process";
const pseudoMethods = new PseudoMethods();

const method = argv[2];
const name = argv[3];
const type = argv[4];


async function main(){
	let value:any;
	switch(method){
		case "SET":
			value = await Methods.setDir(name as string)
		break;
		case "HOME":
			value = await Methods.viewHome();
		break;
		case "REST":
			value = await Methods.createRest(name, type as string);
		break;
	}
	return value;
}
main();







