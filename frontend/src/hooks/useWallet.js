import { useState, useEffect } from "react"
import { ethers } from "ethers"

export default function useWallet(){

const [account,setAccount]=useState("")
const [balance,setBalance]=useState("")

async function connect(){

if(!window.ethereum) return alert("Install MetaMask")

const provider=new ethers.BrowserProvider(window.ethereum)

const accounts=await provider.send("eth_requestAccounts",[])

setAccount(accounts[0])

const bal=await provider.getBalance(accounts[0])

setBalance(ethers.formatEther(bal))

}

async function autoConnect(){

if(!window.ethereum) return

const provider=new ethers.BrowserProvider(window.ethereum)

const accounts=await provider.listAccounts()

if(accounts.length>0){

setAccount(accounts[0].address)

const bal=await provider.getBalance(accounts[0].address)

setBalance(ethers.formatEther(bal))

}

}

useEffect(()=>{

autoConnect()

},[])

return {account,balance,connect}

}