from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

ciudades = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

for nombre, (x, y) in ciudades.items():
    robot.ve_a(x, y, 45)
    robot.pantalla(AZUL)
    robot.texto(nombre)
    robot.nota(79, 250)
    robot.espera(1.5)
