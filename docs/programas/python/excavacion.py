from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

tx, ty = random.randint(30, 270), random.randint(40, 170)
for palas in range(6, 0, -1):
    input(f"Te quedan {palas} palas. Coloca el robot y pulsa Intro")
    x, y, angulo = robot.donde()
    lejos = abs(x - tx) + abs(y - ty)
    if lejos < 25:
        robot.imagen("heart")
        break
    robot.pantalla(NARANJA)
    robot.texto(lejos, 60, NEGRO, 10)
else:
    robot.imagen("sad")
