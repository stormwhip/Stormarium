# 数学 I 历次作业及解答

1. $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$

利用 $\sin x\sim x$、$1-\cos x\sim \frac{x^2}{2}$，先变形得

$$
\frac{\tan x-\sin x}{x^3}
=\frac{\sin x(1-\cos x)}{x^3\cos x}
\longrightarrow\boxed{\frac12}.
$$

---

2. $\displaystyle\lim_{x\to0}\frac{(x+1)\sin5x}{\tan2x}$

由 $\sin5x\sim5x$、$\tan2x\sim2x$，得

$$
\lim_{x\to0}\frac{(x+1)\sin5x}{\tan2x}
=\lim_{x\to0}(x+1)\frac{5x}{2x}
=\boxed{\frac52}.
$$

---

3. $\displaystyle\lim_{x\to0}\frac{\sqrt[3]{1+5x^2}-1}{\ln(1+x)\arctan(\frac{x}{2})}$

因为

$$
\sqrt[3]{1+5x^2}-1\sim\frac53x^2,\qquad
\ln(1+x)\sim x,\qquad \arctan(\frac{x}{2})\sim\frac{x}{2},
$$

所以原极限为 $\displaystyle\frac{\frac{5}{3}}{\frac{1}{2}}=\boxed{\frac{10}{3}}$。

---

4. $\displaystyle\lim_{x\to0}\left[(1+\sin^2x)^{\frac{\ln(1+x)}{1-\cos x}}-1\right]$

令 $\displaystyle u=\frac{\ln(1+x)\ln(1+\sin^2x)}{1-\cos x}$。由

$$
\ln(1+x)\sim x,\qquad
\ln(1+\sin^2x)\sim\sin^2x\sim x^2,\qquad
1-\cos x\sim\frac{x^2}{2},
$$

得 $u\sim2x\to0$。于是原式 $=e^u-1\sim u\to\boxed{0}$。

---

5. $\displaystyle\lim_{x\to1}\frac{\ln\cos(x-1)}{1-\sin(\frac{\pi x}{2})}$

令 $t=x-1\to0$，则

$$
\ln\cos t=\ln\bigl[1+(\cos t-1)\bigr]
\sim\cos t-1\sim-\frac{t^2}{2},
$$

$$
1-\sin(\frac{\pi x}{2})=1-\cos(\frac{\pi t}{2})
\sim\frac{\pi^2t^2}{8}.
$$

故原极限为 $\displaystyle\frac{-\frac{1}{2}}{\frac{\pi^2}{8}}=\boxed{-\frac4{\pi^2}}$。

---

6. $\displaystyle\lim_{x\to+\infty}\left(x+\sqrt{1+x^2}\right)^{\frac{1}{x}}$

**方法一：** 令 $t=\frac{1}{x}\to0^+$，记原式为 $y$。由

$$
\delta=\frac{\sqrt{1+t^2}-1}{2}\sim\frac{t^2}{4},\qquad
\ln(1+\delta)\sim\delta\sim\frac{t^2}{4},
$$

得

$$
\ln y=t\ln\frac{1+\sqrt{1+t^2}}{t}
=t\ln\frac2t+t\ln(1+\delta)\longrightarrow0.
$$

这里用到基本极限 $t\ln t\to0$（$t\to0^+$）。因此 $y\to\boxed{1}$。

**方法二：** 当 $x\ge1$ 时，$1<x+\sqrt{1+x^2}\le3x$。利用 $\ln v\le v-1$（$v>0$），有

$$
0\le\frac{\ln(x+\sqrt{1+x^2})}{x}
\le\frac{\ln(3x)}{x}
=\frac{2\ln\sqrt{3x}}{x}
\le\frac{2(\sqrt{3x}-1)}{x}\longrightarrow0.
$$

因此，$\ln y\to0$，故 $y\to\boxed{1}$。

---

7. $\displaystyle\lim_{n\to\infty}\left(\frac1{n^2+1}+\frac2{n^2+2}+\cdots+\frac n{n^2+n}\right)$

记括号内的和为 $S_n$。当 $1\le k\le n$ 时，

$$
\frac{k}{n^2+n}\le\frac{k}{n^2+k}\le\frac{k}{n^2+1}.
$$

求和并利用 $\displaystyle\sum_{k=1}^n k=\frac{n(n+1)}2$，得

$$
\frac12\le S_n\le\frac{n(n+1)}{2(n^2+1)}\longrightarrow\frac12.
$$

因此，原极限为 $\boxed{\frac12}$。

---

8. 求三次函数 $Q(x)=ax^3+bx^2+cx+d$ 的拐点。

因为 $a\ne0$，且

$$
Q'(x)=3ax^2+2bx+c,\qquad Q''(x)=6ax+2b,
$$

令 $Q''(x)=0$，得 $\displaystyle x_*=-\frac{b}{3a}$。由于
$Q''(x)=6a(x-x_*)$ 在 $x_*$ 两侧异号，故拐点为

$$
\boxed{\left(-\frac{b}{3a},\ Q\!\left(-\frac{b}{3a}\right)\right)}.
$$

---

9. 求圆的曲率半径，其中

$$
\begin{cases}
x=x_0+R\cos\theta,\\
y=y_0+R\sin\theta,
\end{cases}
\qquad R>0.
$$

对 $\theta$ 求导，得

$$
\begin{aligned}
x'&=-R\sin\theta,& y'&=R\cos\theta,\\
x''&=-R\cos\theta,& y''&=-R\sin\theta.
\end{aligned}
$$

因此曲率半径为

$$
\rho=\frac{\bigl[(x')^2+(y')^2\bigr]^{\frac32}}
{|x'y''-y'x''|}
=\frac{(R^2)^{\frac32}}{R^2}
=\boxed{R}.
$$

---

10. $\displaystyle\lim_{n\to\infty}n\left(\arctan n-\frac\pi2\right)$

由 $n>0$ 时 $\arctan n+\arctan\frac1n=\frac\pi2$，得

$$
n\left(\arctan n-\frac\pi2\right)
=-\frac{\arctan(1/n)}{1/n}\longrightarrow\boxed{-1}.
$$

---

11. $\displaystyle\lim_{n\to\infty}\left[\frac{(1+\frac1n)^n}{e}\right]^n$

记原式为 $a_n>0$。利用 $\ln(1+t)=t-\frac{t^2}{2}+O(t^3)$（$t\to0$），得

$$
\begin{aligned}
\ln a_n
&=n\left[n\ln\left(1+\frac1n\right)-1\right]\\
&=n\left[-\frac1{2n}+O\left(\frac1{n^2}\right)\right]
\longrightarrow-\frac12.
\end{aligned}
$$

因此原极限为 $\boxed{e^{-1/2}}$。

---

12. $\displaystyle\lim_{n\to\infty}\frac{n^{100}\ln^{10}n}{2^n}$

令 $a_n=\frac{n^{100}\ln^{10}n}{2^n}$（$n\ge2$），则

$$
\frac{a_{n+1}}{a_n}
=\frac12\left(1+\frac1n\right)^{100}
\left(\frac{\ln(n+1)}{\ln n}\right)^{10}
\longrightarrow\frac12<1.
$$

取 $\frac12<q<1$，则存在 $N$，使 $n\ge N$ 时 $a_{n+1}\le q a_n$，从而
$0<a_n\le a_Nq^{n-N}\to0$。故原极限为 $\boxed{0}$。

---

13. $\displaystyle\lim_{n\to\infty}\frac{2^n\cdot(n!)\cdot\ln^{10}n}{n^n}$

令 $b_n=\frac{2^n\cdot(n!)\cdot\ln^{10}n}{n^n}$（$n\ge2$），则

$$
\begin{aligned}
\frac{b_{n+1}}{b_n}
&=2\left(\frac n{n+1}\right)^n
\left(\frac{\ln(n+1)}{\ln n}\right)^{10}\\
&\longrightarrow\frac2e<1.
\end{aligned}
$$

由第 12 题的几何数列估计可知 $b_n\to0$，故原极限为 $\boxed{0}$。

---

14. $\displaystyle\lim_{n\to\infty}\frac{n^n(n+1)^{10}}{3^n n!}$

令 $c_n=\frac{n^n(n+1)^{10}}{3^n n!}>0$，则

$$
\begin{aligned}
\frac{c_{n+1}}{c_n}
&=\frac13\left(1+\frac1n\right)^n
\left(\frac{n+2}{n+1}\right)^{10}\\
&\longrightarrow\frac e3<1.
\end{aligned}
$$

由第 12 题的几何数列估计可知 $c_n\to0$，故原极限为 $\boxed{0}$。

---

15. 若 $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+x+1}+ax+b\right)=0$，求 $a,b$。

当 $x\to-\infty$ 时，令 $u=\frac1x+\frac1{x^2}$，则 $u\to0$。由 $(1+u)^{1/2}-1\sim\frac u2$，得

$$
\sqrt{x^2+x+1}=-x\sqrt{1+u},\qquad
\sqrt{x^2+x+1}+x=-x\bigl(\sqrt{1+u}-1\bigr)\longrightarrow-\frac12.
$$

因此原式可写为 $(a-1)x+b+\left(\sqrt{x^2+x+1}+x\right)$。由极限为零，得 $a-1=0$，$b-\frac12=0$，所以

$$
\boxed{a=1,\qquad b=\frac12}.
$$

---

16. 若 $\displaystyle\lim_{x\to\infty}\left(\frac{x^2+1}{x+1}-ax+b\right)=3$，求 $a,b$。

由多项式除法，得

$$
\frac{x^2+1}{x+1}-ax+b=(1-a)x+b-1+\frac2{x+1}.
$$

由极限为 $3$，得 $1-a=0$，$b-1=3$，所以

$$
\boxed{a=1,\qquad b=4}.
$$

---

17. $\displaystyle I=\int\frac{dx}{\sqrt{x(4-x)}}$

令 $x=2-a$，则

$$
I=-\int\frac{da}{\sqrt{4-a^2}}.
$$

令 $a=2\sin t$，则 $da=2\cos t\,dt$，从而

$$
\begin{aligned}
I&=-\int\frac{2\cos t\,dt}{2\cos t}=-t+C\\
&=-\arcsin\frac a2+C
=-\arcsin\frac{2-x}{2}+C
=\boxed{\arcsin\frac{x-2}{2}+C}.
\end{aligned}
$$

---

18. $\displaystyle I=\int\frac{dx}{\cos x\sqrt{\sin x}}$

令 $t=\sqrt{\sin x}$，则 $t^2=\sin x$，$2t\,dt=\cos x\,dx$，且 $1-t^4=\cos^2x$，故

$$
\begin{aligned}
I&=\int\frac{2t\,dt}{\cos^2x\cdot t}
=\int\frac{2\,dt}{1-t^4}\\
&=\int\frac{dt}{1+t^2}
+\frac12\int\frac{dt}{1+t}
+\frac12\int\frac{dt}{1-t}\\
&=\arctan t+\frac12\ln|1+t|-\frac12\ln|1-t|+C\\
&=\arctan t+\frac12\ln\left|\frac{1+t}{1-t}\right|+C\\
&=\boxed{\arctan\sqrt{\sin x}+\frac12\ln\left|\frac{1+\sqrt{\sin x}}{1-\sqrt{\sin x}}\right|+C}.
\end{aligned}
$$

---

19. $\displaystyle I=\int\frac{dx}{(x+1)(x^2-2x+2)}$

由部分分式分解，

$$
\begin{aligned}
I&=\frac15\int\frac{dx}{x+1}
-\frac15\int\frac{x-3}{x^2-2x+2}\,dx\\
&=\frac15\ln|x+1|
-\frac1{10}\int\frac{2x-2}{x^2-2x+2}\,dx
+\frac25\int\frac{dx}{(x-1)^2+1}\\
&=\boxed{\frac15\ln|x+1|-\frac1{10}\ln(x^2-2x+2)
+\frac25\arctan(x-1)+C}.
\end{aligned}
$$

---

20. $\displaystyle I=\int\frac{dx}{1+\sin x+\cos x}$

令 $u=\tan\frac x2$，则

$$
dx=\frac{2\,du}{1+u^2},\qquad
\sin x=\frac{2u}{1+u^2},\qquad
\cos x=\frac{1-u^2}{1+u^2}.
$$

因此，

$$
\begin{aligned}
I&=\int\frac{\dfrac{2\,du}{1+u^2}}
{1+\dfrac{2u}{1+u^2}+\dfrac{1-u^2}{1+u^2}}
=\int\frac{du}{u+1}\\
&=\boxed{\ln|u+1|+C
=\ln\left|\tan\frac x2+1\right|+C}.
\end{aligned}
$$

---

21. 连续函数 $f(x)$ 在区间 $[-3,-2]$、$[2,3]$ 上的图形分别是直径为 $1$ 的上、下半圆周，在区间 $[-2,0]$、$[0,2]$ 上的图形分别是直径为 $2$ 的下、上半圆周。设 $F(x)=\int_0^x f(t)\,dt$，则下列结论正确的是

A. $F(3)=-\frac34F(-2)$。　B. $F(3)=\frac54F(2)$。

C. $F(-3)=\frac34F(2)$。　D. $F(-3)=-\frac54F(-2)$。

由半圆面积及积分方向，得

$$
F(2)=\frac{\pi}{2},\qquad F(-2)=\frac{\pi}{2},\qquad
F(-3)=F(-2)-\frac{\pi}{8}=\frac{3\pi}{8}.
$$

因此 $F(-3)=\frac34F(2)$，选 $\boxed{\mathrm C}$。

---

22. 设 $f(x)$ 连续，且 $\displaystyle\lim_{x\to+\infty}f(x)=1$，求极限 $\displaystyle\lim_{x\to+\infty}\int_x^{x+2}t\sin\left(\frac3t\right)f(t)\,dt$。

由积分中值定理，存在 $\xi\in(x,x+2)$，使

$$
\int_x^{x+2}t\sin\left(\frac3t\right)f(t)\,dt
=2\xi\sin\left(\frac3\xi\right)f(\xi).
$$

当 $x\to+\infty$ 时，$\xi\to+\infty$，故 $\xi\sin(3/\xi)\to3$，$f(\xi)\to1$。因此原极限为 $\boxed{6}$。

---

23. 求极限 $\displaystyle\lim_{n\to\infty}\left[\left(1+\frac{1^2}{n^2}\right)\left(1+\frac{2^2}{n^2}\right)\cdots\left(1+\frac{n^2}{n^2}\right)\right]^{1/n}$。

记括号内乘积的 $1/n$ 次方为 $a_n$，取对数并利用定积分的定义，得

$$
\ln a_n=\frac1n\sum_{k=1}^n\ln\left(1+\frac{k^2}{n^2}\right)
\longrightarrow\int_0^1\ln(1+x^2)\,dx.
$$

分部积分可得

$$
\begin{aligned}
\int_0^1\ln(1+x^2)\,dx
&=\left[x\ln(1+x^2)\right]_0^1
-2\int_0^1\frac{x^2}{1+x^2}\,dx\\
&=\ln2-2\left[x-\arctan x\right]_0^1
=\ln2-2+\frac{\pi}{2}.
\end{aligned}
$$

因此原极限为 $\boxed{2e^{\frac{\pi}{2}-2}}$。

---

24. 计算积分 $\displaystyle I=\int_0^2\frac{x}{e^x+e^{2-x}}\,dx$。

令 $x=2-u$，得

$$
I=\int_0^2\frac{2-x}{e^x+e^{2-x}}\,dx
=2\int_0^2\frac{dx}{e^x+e^{2-x}}-I.
$$

因此，令 $t=e^{x-1}$，有

$$
\begin{aligned}
I&=\frac1e\int_0^2\frac{dx}{e^{x-1}+e^{1-x}}
=\frac1e\int_{1/e}^{e}\frac{dt}{1+t^2}\\
&=\frac1e\left(\arctan e-\arctan\frac1e\right)
=\boxed{\frac2e\left(\arctan e-\frac\pi4\right)}.
\end{aligned}
$$

---

25. 已知 $f(x)$ 连续，$\displaystyle\int_0^x t f(x-t)\,dt=1-\cos x$，求 $\displaystyle\int_0^{\pi/2}f(x)\,dx$。

令 $u=x-t$，则

$$
\int_0^x t f(x-t)\,dt
=x\int_0^x f(u)\,du-\int_0^x u f(u)\,du
=1-\cos x.
$$

两边对 $x$ 求导，得

$$
\int_0^x f(u)\,du=\sin x.
$$

令 $x=\frac\pi2$，得 $\displaystyle\int_0^{\pi/2}f(x)\,dx=\boxed{1}$。

---

26. 设连续函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足 $f(x)=f(x-\pi)+\sin x$，且 $\displaystyle\int_0^\pi f(x)\,dx=\frac{\pi^2}{2}$，求 $\displaystyle\int_\pi^{3\pi}f(x)\,dx$。

由题设可得

$$
f(x+\pi)=f(x)-\sin x,\qquad f(x+2\pi)=f(x).
$$

因此，

$$
\begin{aligned}
\int_\pi^{3\pi}f(x)\,dx
&=\int_0^\pi\bigl[f(x)-\sin x\bigr]\,dx
+\int_0^\pi f(x)\,dx\\
&=2\cdot\frac{\pi^2}{2}+[\cos x]_0^\pi
=\boxed{\pi^2-2}.
\end{aligned}
$$

---

27. 求连续函数 $f(x)$，使它满足 $x\displaystyle\int_0^1 f(tx)\,dt=f(x)+x$。

令 $u=tx$，则对任意实数 $x$，原方程可写为

$$
\int_0^x f(u)\,du=f(x)+x.
$$

令 $x=0$，得 $f(0)=0$。由上式可知 $f$ 可导，两边求导得

$$
f'(x)=f(x)-1.
$$

解此微分方程，并代入 $f(0)=0$，得 $\boxed{f(x)=1-e^x}$。代回原方程可验证该函数满足题意。

---

28. 设连续曲线 $y=f(x)$ 为连接 $A(1,0)$ 与 $B(0,1)$ 的弧段，且位于弦 $AB$ 的上方。$P(x,y)$ 为其上任意一点，弦 $BP$ 与该曲线围成的面积为 $x^3$，求曲线方程。

记曲线与弦 $BP$ 的有向面积为 $S(x)$。它在 $(0,1]$ 上连续，且由题意满足 $|S(x)|=x^3>0$。由于曲线位于弦 $AB$ 上方，$S(1)>0$，故对 $0<x\le1$ 有 $S(x)=x^3$。由 $f(0)=1$、$f(1)=0$，得

$$
\int_0^x f(t)\,dt-\frac{x}{2}\bigl[1+f(x)\bigr]=x^3,
\qquad 0\le x\le1.
$$

由此式在 $x>0$ 时可知 $f$ 可导。两边求导并整理，得

$$
f'(x)-\frac{1}{x}f(x)=-6x-\frac1x.
$$

解得 $f(x)=-6x^2+Cx+1$。由 $f(1)=0$，得 $C=5$，故

$$
\boxed{y=-6x^2+5x+1\qquad(0\le x\le1)}.
$$

验证可得该曲线与弦 $AB$ 的纵坐标之差为 $6x(1-x)$，且弦 $BP$ 与曲线围成的面积为 $x^3$，符合题意。
