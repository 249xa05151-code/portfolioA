function add(a, b)
{
    let c = a + b;
    document.write("Sum = " + c+ "<br>");
}

add(10, 20);
function greet()
{
   document.write("hi <br>");
}
greet();
function prime(n)
{
    let count = 0;

    for(let i = 1; i <= n; i++)
    {
        if(n % i == 0)
        {
            count++;
        }
    }

    if(count == 2)
    {
        document.write(n + " is a Prime Number");
    }
    else
    {
        document.write(n + " is Not a Prime Number");
    }
}
prime(10);