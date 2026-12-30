from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

anterior = -1
while True:
    x, y, angle = robot.on()
    numero = x // 10
    if numero != anterior:
        anterior = numero
        robot.pantalla(BLANC)
        robot.ordre("[tft:line]", 20, 120, 220, 120, NEGRE)
        for nivell, valor in ((0, numero // 20), (1, numero % 20)):
            base = 110 if nivell == 0 else 230
            if valor == 0:
                if nivell == 1:
                    robot.ordre("[tft:circle]", 120, 205, 22, LILA, False)
                continue
            yb = base
            for ratlla in range(valor // 5):
                robot.ordre("[tft:rect]", 50, yb - 14, 140, 14, BLAU, True)
                yb -= 20
            xp = 120 - (valor % 5 - 1) * 15
            for punt in range(valor % 5):
                robot.ordre("[tft:circle]", xp, yb - 10, 9, VERMELL, True)
                xp += 30
    robot.espera(0.3)
