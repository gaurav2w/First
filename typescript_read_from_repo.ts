interface repo {
  id: number;
  name: string;
  forks: number;
  fork: boolean;
}

async function fetchdata(username: string): Promise<repo[]> {
  const url = `https://api.github.com/users/torvalds/repos`;
  const response = await fetch(url, {
    headers: { "User-Agent": "Gaurav Client" },
  });
  if (!response.ok)
    throw new Error("this is a error");
const data = (await response.json()) as repo[];
return data;
}

async function main(): Promise<void> {
    try{
    const targetuser = process.argv[2] ?? "torvald";
    const repos = (await fetchdata(targetuser));
    const toprepos = repos
    .filter((repo)=>!repo.fork)
    .sort((a,b)=>b.forks-a.forks)
    .slice(0,5);
    console.log(`\n Top respoituyr for @${targetuser}`);
    for (const repo of toprepos){
        console.log(`- ${repo.name} | ID: ${repo.id ?? "N/A"} | forks: ${repo.forks}`);
    }  
}
catch (error){
    console.error("this is error my guy");
}
}

main();