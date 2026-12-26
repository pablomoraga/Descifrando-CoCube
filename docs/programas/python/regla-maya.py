from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

anterior = -1
while True:
    x, y, angulo = robot.donde()
    numero = x // 10
    if numero != anterior:
        anterior = numero
        robot.pantalla(BLANCO)
        robot.orden("[tft:line]", 20, 120, 220, 120, NEGRO)
        for nivel, valor in ((0, numero // 20), (1, numero % 20)):
            base = 110 if nivel == 0 else 230
            if valor == 0:
                if nivel == 1:
                    robot.orden("[tft:circle]", 120, 205, 22, MORADO, False)
                continue
            yb = base
            for raya in range(valor // 5):
                robot.orden("[tft:rect]", 50, yb - 14, 140, 14, AZUL, True)
                yb -= 20
            xp = 120 - (valor % 5 - 1) * 15
            for punto in range(valor % 5):
                robot.orden("[tft:circle]", xp, yb - 10, 9, ROJO, True)
                xp += 30
    robot.espera(0.3)
