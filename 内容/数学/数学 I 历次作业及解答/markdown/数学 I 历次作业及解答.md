# 数学 I 历次作业及解答

1. $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$

$$
\frac{\tan x-\sin x}{x^3}=\frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac1{\cos x}\longrightarrow\boxed{\frac12}.
$$

---

2. $\displaystyle\lim_{x\to0}\frac{(x+1)\sin5x}{\tan2x}$

由 $\sin5x\sim5x$、$\tan2x\sim2x$，原式 $\to\boxed{5/2}$。

---

3. $\displaystyle\lim_{x\to0}\frac{\sqrt[3]{1+5x^2}-1}{\ln(1+x)\arctan(\frac{x}{2})}$

分子 $\sim5x^2/3$，分母 $\sim x^2/2$，原式 $\to\boxed{10/3}$。

---

4. $\displaystyle\lim_{x\to0}\left[(1+\sin^2x)^{\frac{\ln(1+x)}{1-\cos x}}-1\right]$

令 $u=\ln(1+x)\ln(1+\sin^2x)/(1-\cos x)\sim 2x\to0$，原式 $e^u-1\to\boxed{0}$。

---

5. $\displaystyle\lim_{x\to1}\frac{\ln\cos(x-1)}{1-\sin(\frac{\pi x}{2})}$

令 $t=x-1$。分子 $\ln\cos t\sim-t^2/2$，分母 $1-\cos(\pi t/2)\sim\pi^2 t^2/8$，故极限为 $\boxed{-4/\pi^2}$。

---

6. $\displaystyle\lim_{x\to+\infty}\left(x+\sqrt{1+x^2}\right)^{\frac{1}{x}}$

当 $x\ge1$ 时，$0<\ln(x+\sqrt{1+x^2})/x\le\ln(3x)/x\to0$，故原式趋于 $\boxed{1}$。

---

7. $\displaystyle\lim_{n\to\infty}\left(\frac1{n^2+1}+\frac2{n^2+2}+\cdots+\frac n{n^2+n}\right)$

记括号内的和为 $S_n$。逐项以 $n^2+n$、$n^2+1$ 代替分母，得

$$
\frac12=\frac{\sum_{k=1}^n k}{n^2+n}\le S_n\le\frac{\sum_{k=1}^n k}{n^2+1}\longrightarrow\frac12.
$$

---

8. 求三次函数 $Q(x)=ax^3+bx^2+cx+d$ 的拐点。

$Q''(x)=6ax+2b$ 在 $x_*=-b/(3a)$ 两侧异号，故拐点为 $\boxed{(x_*,Q(x_*))}$。

---

9. 求圆的曲率半径，其中

$$
\begin{cases}
x=x_0+R\cos\theta,\\
y=y_0+R\sin\theta,
\end{cases}
\qquad R>0.
$$

由参数方程得 $(x')^2+(y')^2=R^2$、$x'y''-y'x''=R^2$，故

$$
\rho=\frac{\bigl[(x')^2+(y')^2\bigr]^{\frac32}}
{|x'y''-y'x''|}
=\frac{(R^2)^{\frac32}}{R^2}
=\boxed{R}.
$$

---

10. $\displaystyle\lim_{n\to\infty}n\left(\arctan n-\frac\pi2\right)$

由 $\arctan n+\arctan(1/n)=\pi/2$，原式为 $-\arctan(1/n)/(1/n)\to\boxed{-1}$。

---

11. $\displaystyle\lim_{n\to\infty}\left[\frac{(1+\frac1n)^n}{e}\right]^n$

记原式括号的 $n$ 次方为 $a_n$，则 $\ln a_n=n[n\ln(1+1/n)-1]=-1/2+O(1/n)$，故 $a_n\to\boxed{e^{-1/2}}$。

---

12. $\displaystyle\lim_{n\to\infty}\frac{n^{100}\ln^{10}n}{2^n}$

令 $a_n=\frac{n^{100}\ln^{10}n}{2^n}$（$n\ge2$），则

$$
\frac{a_{n+1}}{a_n}
=\frac12\left(1+\frac1n\right)^{100}
\left(\frac{\ln(n+1)}{\ln n}\right)^{10}
\longrightarrow\frac12<1.
$$

因此对充分大的 $n$，$a_{n+1}\le qa_n$（$1/2<q<1$），故 $a_n\to\boxed{0}$。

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

同第 12 题，$b_n\to\boxed{0}$。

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

同第 12 题，$c_n\to\boxed{0}$。

---

15. 若 $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+x+1}+ax+b\right)=0$，求 $a,b$。

当 $x\to-\infty$ 时，有理化得

$$
\sqrt{x^2+x+1}+x=\frac{x+1}{\sqrt{x^2+x+1}-x}\longrightarrow-\frac12.
$$

原式等于 $(a-1)x+b+\sqrt{x^2+x+1}+x$，极限为零须 $\boxed{a=1,\ b=1/2}$。

---

16. 若 $\displaystyle\lim_{x\to\infty}\left(\frac{x^2+1}{x+1}-ax+b\right)=3$，求 $a,b$。

原式为 $(1-a)x+b-1+2/(x+1)$，极限为 $3$ 须 $\boxed{a=1,\ b=4}$。

---

17. $\displaystyle I=\int\frac{dx}{\sqrt{x(4-x)}}$

令 $u=(x-2)/2$，则 $I=\int du/\sqrt{1-u^2}=\boxed{\arcsin((x-2)/2)+C}$。

---

18. $\displaystyle I=\int\frac{dx}{\cos x\sqrt{\sin x}}$

令 $t=\sqrt{\sin x}$，则

$$
I=\int\frac{2\,dt}{1-t^4}
=\int\left(\frac1{1+t^2}+\frac1{1-t^2}\right)dt
=\arctan t+\frac12\ln\left|\frac{1+t}{1-t}\right|+C.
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

令 $u=\tan(x/2)$，则 $dx=2\,du/(1+u^2)$，$1+\sin x+\cos x=2(1+u)/(1+u^2)$，故 $I=\boxed{\ln|1+\tan(x/2)|+C}$。

---

21. 连续函数 $f(x)$ 在区间 $[-3,-2]$、$[2,3]$ 上的图形分别是直径为 $1$ 的上、下半圆周，在区间 $[-2,0]$、$[0,2]$ 上的图形分别是直径为 $2$ 的下、上半圆周。设 $F(x)=\int_0^x f(t)\,dt$，则下列结论正确的是

A. $F(3)=-\frac34F(-2)$。　B. $F(3)=\frac54F(2)$。

C. $F(-3)=\frac34F(2)$。　D. $F(-3)=-\frac54F(-2)$。

由有向面积，

$$
F(2)=\frac{\pi}{2},\qquad F(-2)=\frac{\pi}{2},\qquad
F(-3)=F(-2)-\frac{\pi}{8}=\frac{3\pi}{8}.
$$

因此 $F(-3)=\frac34F(2)$，选 $\boxed{\mathrm C}$。

---

22. 设 $f(x)$ 连续，且 $\displaystyle\lim_{x\to+\infty}f(x)=1$，求极限 $\displaystyle\lim_{x\to+\infty}\int_x^{x+2}t\sin\left(\frac3t\right)f(t)\,dt$。

由积分中值定理，原积分为 $2\xi\sin(3/\xi)f(\xi)$，其中 $\xi\in(x,x+2)$。当 $x\to+\infty$ 时，$\xi\sin(3/\xi)\to3$，$f(\xi)\to1$，故极限为 $\boxed{6}$。

---

23. 求极限 $\displaystyle\lim_{n\to\infty}\left[\left(1+\frac{1^2}{n^2}\right)\left(1+\frac{2^2}{n^2}\right)\cdots\left(1+\frac{n^2}{n^2}\right)\right]^{1/n}$。

记原数列为 $a_n$。取对数，得黎曼和：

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

令 $t=e^{x-1}$，得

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

令 $u=x-t$，原式为 $\int_0^x(x-u)f(u)\,du=1-\cos x$。对 $x$ 求导得 $\int_0^x f(u)\,du=\sin x$，取 $x=\pi/2$ 即得 $\boxed{1}$。

---

26. 设连续函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足 $f(x)=f(x-\pi)+\sin x$，且 $\displaystyle\int_0^\pi f(x)\,dx=\frac{\pi^2}{2}$，求 $\displaystyle\int_\pi^{3\pi}f(x)\,dx$。

由 $f(x+\pi)=f(x)-\sin x$，得 $f(x+2\pi)=f(x)$。因此

$$
\int_\pi^{3\pi}f(x)\,dx=2\int_0^\pi f(x)\,dx-\int_0^\pi\sin x\,dx=\boxed{\pi^2-2}.
$$

---

27. 求连续函数 $f(x)$，使它满足 $x\displaystyle\int_0^1 f(tx)\,dt=f(x)+x$。

换元得 $\int_0^x f(u)\,du=f(x)+x$。取 $x=0$，再求导，得 $f(0)=0$、$f'=f-1$，解得 $\boxed{f(x)=1-e^x}$；代入满足原式。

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

---

29. 设 $\displaystyle f(x)=\int_1^x\frac{\ln(1+t)}t\,dt$，计算 $\displaystyle I=\int_0^1\frac{f(x)}{\sqrt x}\,dx$。

在 $0\le x\le t\le1$ 上交换积分次序（$\ln(1+t)/t$ 有界，$x^{-1/2}$ 可积），再分部积分：

$$
I=-2\int_0^1\frac{\ln(1+t)}{\sqrt t}\,dt
=-4\ln2+4\int_0^1\frac{\sqrt t}{1+t}\,dt.
$$

令 $t=u^2$，得 $I=-4\ln2+8[u-\arctan u]_0^1=\boxed{8-2\pi-4\ln2}$。

---

30. 计算 $\displaystyle I=\int_{1/2}^{3/2}\frac{dx}{\sqrt{|x-x^2|}}$。

在 $x=1$ 处分段，两侧均令 $u=2x-1$：

$$
I=\int_0^1\frac{du}{\sqrt{1-u^2}}+\int_1^2\frac{du}{\sqrt{u^2-1}}
=\frac{\pi}{2}+\ln(2+\sqrt3).
$$

---

31. 求 $\displaystyle\lim_{x\to0}\frac{\int_0^x\!\left[\int_0^{u^2}\arctan(1+t)\,dt\right]du}{x(1-\cos x)}$。

因 $x(1-\cos x)\sim x^3/2$，对换分母后的 $0/0$ 型极限两次用洛必达法则：

$$
\lim_{x\to0}\frac{\int_0^{x^2}\arctan(1+t)\,dt}{3x^2/2}
=\lim_{x\to0}\frac{2x\arctan(1+x^2)}{3x}
=\frac{\pi}{6}.
$$

---

32. 设 $f$ 为非负连续函数，且 $\displaystyle f(x)\int_0^x f(x-t)\,dt=\sin^4x$，求 $f$ 在 $\displaystyle[0,\frac\pi2]$ 上的积分平均值。

令 $F(x)=\int_0^x f(t)\,dt$。换元得 $FF'=\sin^4x$，故

$$
\frac{F(\pi/2)^2}{2}=\int_0^{\pi/2}\sin^4x\,dx=\frac{3\pi}{16}.
$$

因 $F(\pi/2)\ge0$，平均值为 $\displaystyle\frac{2}{\pi}F(\pi/2)=\boxed{\sqrt{\frac{3}{2\pi}}}$。

---

33. 求方程 $(x+1)y''+y'=\ln(x+1)$ 的通解。

左端为 $[(x+1)y']'$。积分得 $(x+1)y'=(x+1)\ln(x+1)-(x+1)+C_1$，再积分并合并常数：

$$
\boxed{y=(x+C_1)\ln(x+1)-2x+C_2,\qquad x>-1}
$$

---

34. 求方程 $2yy''=(y')^2+y^2$ 满足 $y(0)=1$、$y'(0)=-1$ 的特解。

在 $y>0$ 的初值邻域令 $u=y'/y$，得 $2u'=1-u^2$、$u(0)=-1$。由初值解的唯一性，$u\equiv-1$，故 $y'=-y$。由 $y(0)=1$ 得 $\boxed{y=e^{-x}}$，代入原方程在 $\mathbb R$ 上成立。

---

35. 若 $y=e^{2x}+(x+1)e^x$ 是方程 $y''+ay'+by=ce^x$ 的解，求 $a,b,c$ 及该方程的通解。

代入并比较 $e^{2x}$、$xe^x$、$e^x$ 的系数，得

$$
4+2a+b=0,\qquad 1+a+b=0,\qquad 3+2a+b=c
$$

解得 $\boxed{a=-3,\ b=2,\ c=-1}$。齐次方程的特征根为 $1,2$，从已知特解中减去齐次解 $e^{2x}+e^x$，得特解 $xe^x$，故通解为

$$
\boxed{y=C_1e^x+C_2e^{2x}+xe^x}
$$
